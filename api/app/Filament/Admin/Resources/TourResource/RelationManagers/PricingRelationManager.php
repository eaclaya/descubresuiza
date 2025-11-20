<?php

namespace App\Filament\Admin\Resources\TourResource\RelationManagers;

use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\RelationManagers\RelationManager;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\SoftDeletingScope;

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
                    ->unique(ignoreRecord: true),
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
                Forms\Components\Textarea::make('description')
                    ->label('Description')
                    ->rows(3)
                    ->maxLength(500)
                    ->columnSpanFull(),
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
