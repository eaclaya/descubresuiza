<?php

namespace App\Filament\Admin\Resources\TourResource\RelationManagers;

use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\RelationManagers\RelationManager;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\SoftDeletingScope;
use Illuminate\Validation\Rules\Unique;

class PricingRelationManager extends RelationManager
{
    protected static string $relationship = 'pricing';

    public function form(Form $form): Form
    {
        return $form
            ->schema([
                Forms\Components\Select::make('plan_type')
                    ->label('Plan Type')
                    ->options([
                        'group' => 'Tour Grupal',
                        'private' => 'Tour Privado',
                        'photoSession' => 'Tour con Sesión Fotográfica',
                    ])
                    ->required()
                    ->unique(
                        modifyRuleUsing: fn (Unique $rule) => $rule->where(
                            'tour_id',
                            $this->getOwnerRecord()?->getKey()
                        ),
                        ignoreRecord: true
                    ),
                Forms\Components\TextInput::make('regular_price')
                    ->label('Regular Price')
                    ->required()
                    ->numeric()
                    ->prefix('CHF')
                    ->minValue(0)
                    ->step(0.01),
                Forms\Components\TextInput::make('discount_price')
                    ->label('Discount Price')
                    ->numeric()
                    ->prefix('CHF')
                    ->minValue(0)
                    ->step(0.01)
                    ->nullable(),
                Forms\Components\TextInput::make('adult_price')
                    ->label('Adult Price')
                    ->numeric()
                    ->prefix('CHF')
                    ->minValue(0)
                    ->step(0.01)
                    ->helperText('Overrides regular price for adults if set'),
                Forms\Components\TextInput::make('child_price')
                    ->label('Child Price')
                    ->numeric()
                    ->prefix('CHF')
                    ->minValue(0)
                    ->step(0.01)
                    ->helperText('Price per child; defaults to adult price if empty')
                    ->nullable(),
                Forms\Components\Textarea::make('description')
                    ->label('Description')
                    ->rows(3)
                    ->maxLength(500)
                    ->columnSpanFull(),
                Forms\Components\Toggle::make('allow_direct_payment')
                    ->label('Permitir pago directo con Stripe')
                    ->helperText('Si está activo, el cliente podrá pagar inmediatamente sin esperar aprobación.')
                    ->default(false),
                Forms\Components\Repeater::make('features')
                    ->label('Plan Features')
                    ->simple(
                        Forms\Components\TextInput::make('feature')
                            ->label('')
                            ->required()
                            ->maxLength(255)
                            ->placeholder('Enter plan feature')
                    )
                    ->defaultItems(0)
                    ->addActionLabel('Add Feature')
                    ->reorderable()
                    ->columnSpanFull()
                    ->helperText('Add features specific to this pricing plan'),
                Forms\Components\Section::make('Translations')
                    ->description('Add localized titles, descriptions, and features. Spanish content is used by default.')
                    ->schema([
                        Forms\Components\Repeater::make('translations')
                            ->relationship()
                            ->schema([
                                Forms\Components\Select::make('locale')
                                    ->options([
                                        'es' => 'Español',
                                        'en' => 'English',
                                    ])
                                    ->required()
                                    ->label('Locale'),
                                Forms\Components\TextInput::make('title')
                                    ->label('Plan name (translated)')
                                    ->maxLength(255)
                                    ->helperText('Overrides the default plan label for this locale'),
                                Forms\Components\Textarea::make('description')
                                    ->label('Description')
                                    ->rows(3)
                                    ->maxLength(500),
                                Forms\Components\Repeater::make('features')
                                    ->label('Features')
                                    ->simple(
                                        Forms\Components\TextInput::make('feature')
                                            ->label('')
                                            ->maxLength(255)
                                    )
                                    ->defaultItems(0)
                                    ->addActionLabel('Add Feature')
                                    ->reorderable(),
                            ])
                            ->collapsed()
                            ->addActionLabel('Add Translation')
                            ->columnSpanFull(),
                    ])
                    ->collapsed(),
                Forms\Components\Toggle::make('is_active')
                    ->label('Active')
                    ->default(true)
                    ->required(),
                Forms\Components\TextInput::make('sort_order')
                    ->label('Sort Order')
                    ->numeric()
                    ->default(0)
                    ->required()
                    ->helperText('Lower numbers appear first'),
            ]);
    }

    public function table(Table $table): Table
    {
        return $table
            ->recordTitleAttribute('plan_type')
            ->columns([
                Tables\Columns\TextColumn::make('plan_type')
                    ->label('Plan Type')
                    ->formatStateUsing(fn (string $state): string => match($state) {
                        'group' => 'Tour Grupal',
                        'private' => 'Tour Privado',
                        'photoSession' => 'Tour con Sesión Fotográfica',
                        default => $state,
                    })
                    ->badge()
                    ->color(fn (string $state): string => match($state) {
                        'group' => 'success',
                        'private' => 'warning',
                        'photoSession' => 'info',
                        default => 'gray',
                    }),
                Tables\Columns\TextColumn::make('regular_price')
                    ->label('Regular Price')
                    ->money('CHF')
                    ->sortable(),
                Tables\Columns\TextColumn::make('discount_price')
                    ->label('Discount Price')
                    ->money('CHF')
                    ->placeholder('N/A'),
                Tables\Columns\TextColumn::make('adult_price')
                    ->label('Adult Price')
                    ->money('CHF')
                    ->placeholder('Regular'),
                Tables\Columns\TextColumn::make('child_price')
                    ->label('Child Price')
                    ->money('CHF')
                    ->placeholder('Adult price'),
                Tables\Columns\TextColumn::make('discount_percentage')
                    ->label('Discount %')
                    ->suffix('%')
                    ->placeholder('N/A'),
                Tables\Columns\IconColumn::make('is_active')
                    ->label('Active')
                    ->boolean()
                    ->sortable(),
                Tables\Columns\TextColumn::make('sort_order')
                    ->label('Order')
                    ->sortable(),
            ])
            ->defaultSort('sort_order')
            ->filters([
                Tables\Filters\TernaryFilter::make('is_active')
                    ->label('Active Status')
                    ->placeholder('All plans')
                    ->trueLabel('Active only')
                    ->falseLabel('Inactive only'),
            ])
            ->headerActions([
                Tables\Actions\CreateAction::make(),
            ])
            ->actions([
                Tables\Actions\EditAction::make(),
                Tables\Actions\DeleteAction::make(),
            ])
            ->bulkActions([
                Tables\Actions\BulkActionGroup::make([
                    Tables\Actions\DeleteBulkAction::make(),
                ]),
            ])
            ->reorderable('sort_order');
    }
}
