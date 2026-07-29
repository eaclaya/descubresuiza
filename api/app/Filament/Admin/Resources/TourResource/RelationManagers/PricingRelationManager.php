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
        $stripeConfigured = !empty(config('services.stripe.secret_key')) && !empty(config('services.stripe.key'));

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

                Forms\Components\Section::make('Pricing Configuration')
                    ->description('Choose between per-person pricing or manual pricing for different group sizes (1-8 people)')
                    ->schema([
                        Forms\Components\Select::make('pricing_mode')
                            ->label('Pricing Mode')
                            ->options([
                                'per_person' => 'Per Person - Price multiplied by number of participants',
                                'manual' => 'Manual - Set different prices for each group size (1-8 people)',
                            ])
                            ->default('per_person')
                            ->required()
                            ->live()
                            ->helperText('Per Person: Set adult/child prices that multiply by participant count. Manual: Set fixed total prices for each group size.'),

                        // Per-Person Pricing Fields
                        Forms\Components\Fieldset::make('Per-Person Pricing')
                            ->schema([
                                Forms\Components\TextInput::make('regular_price')
                                    ->label('Regular Price (per person)')
                                    ->required()
                                    ->numeric()
                                    ->prefix('CHF')
                                    ->minValue(0)
                                    ->step(0.01)
                                    ->helperText('Base price per person'),
                                Forms\Components\TextInput::make('discount_price')
                                    ->label('Discount Price (per person)')
                                    ->numeric()
                                    ->prefix('CHF')
                                    ->minValue(0)
                                    ->step(0.01)
                                    ->nullable()
                                    ->helperText('Optional discounted price per person'),
                                Forms\Components\TextInput::make('adult_price')
                                    ->label('Adult Price (per person)')
                                    ->numeric()
                                    ->prefix('CHF')
                                    ->minValue(0)
                                    ->step(0.01)
                                    ->helperText('Overrides regular price for adults if set'),
                                Forms\Components\TextInput::make('child_price')
                                    ->label('Child Price (per person)')
                                    ->numeric()
                                    ->prefix('CHF')
                                    ->minValue(0)
                                    ->step(0.01)
                                    ->helperText('Price per child; defaults to adult price if empty')
                                    ->nullable(),
                            ])
                            ->columns(2)
                            ->visible(fn (Forms\Get $get): bool => $get('pricing_mode') !== 'manual'),

                        // Manual Pricing Fields
                        Forms\Components\Fieldset::make('Manual Pricing by Group Size')
                            ->schema([
                                Forms\Components\TextInput::make('manual_prices.1')
                                    ->label('1 Person')
                                    ->numeric()
                                    ->prefix('CHF')
                                    ->minValue(0)
                                    ->step(0.01)
                                    ->placeholder('Total price'),
                                Forms\Components\TextInput::make('manual_prices.2')
                                    ->label('2 People')
                                    ->numeric()
                                    ->prefix('CHF')
                                    ->minValue(0)
                                    ->step(0.01)
                                    ->placeholder('Total price'),
                                Forms\Components\TextInput::make('manual_prices.3')
                                    ->label('3 People')
                                    ->numeric()
                                    ->prefix('CHF')
                                    ->minValue(0)
                                    ->step(0.01)
                                    ->placeholder('Total price'),
                                Forms\Components\TextInput::make('manual_prices.4')
                                    ->label('4 People')
                                    ->numeric()
                                    ->prefix('CHF')
                                    ->minValue(0)
                                    ->step(0.01)
                                    ->placeholder('Total price'),
                                Forms\Components\TextInput::make('manual_prices.5')
                                    ->label('5 People')
                                    ->numeric()
                                    ->prefix('CHF')
                                    ->minValue(0)
                                    ->step(0.01)
                                    ->placeholder('Total price'),
                                Forms\Components\TextInput::make('manual_prices.6')
                                    ->label('6 People')
                                    ->numeric()
                                    ->prefix('CHF')
                                    ->minValue(0)
                                    ->step(0.01)
                                    ->placeholder('Total price'),
                                Forms\Components\TextInput::make('manual_prices.7')
                                    ->label('7 People')
                                    ->numeric()
                                    ->prefix('CHF')
                                    ->minValue(0)
                                    ->step(0.01)
                                    ->placeholder('Total price'),
                                Forms\Components\TextInput::make('manual_prices.8')
                                    ->label('8 People')
                                    ->numeric()
                                    ->prefix('CHF')
                                    ->minValue(0)
                                    ->step(0.01)
                                    ->placeholder('Total price'),
                            ])
                            ->columns(4)
                            ->visible(fn (Forms\Get $get): bool => $get('pricing_mode') === 'manual'),

                        Forms\Components\Placeholder::make('manual_pricing_hint')
                            ->content('Set the total price for each group size. Leave empty if that group size is not available.')
                            ->visible(fn (Forms\Get $get): bool => $get('pricing_mode') === 'manual'),
                    ]),

                Forms\Components\Textarea::make('description')
                    ->label('Description')
                    ->rows(3)
                    ->maxLength(500)
                    ->columnSpanFull(),
                Forms\Components\Toggle::make('allow_direct_payment')
                    ->label('Permitir pago directo con Stripe')
                    ->helperText($stripeConfigured 
                        ? 'Si está activo, el cliente podrá pagar inmediatamente sin esperar aprobación.' 
                        : 'Deshabilitado: Las llaves de Stripe no están configuradas en el servidor. Configure STRIPE_PUBLISHABLE_KEY y STRIPE_SECRET_KEY en el archivo .env.')
                    ->disabled(!$stripeConfigured)
                    ->dehydrateStateUsing(fn ($state) => $stripeConfigured ? $state : false)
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
        $stripeConfigured = !empty(config('services.stripe.secret_key')) && !empty(config('services.stripe.key'));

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
                Tables\Columns\TextColumn::make('pricing_mode')
                    ->label('Pricing Mode')
                    ->formatStateUsing(fn (?string $state): string => match($state) {
                        'manual' => 'Manual',
                        default => 'Per Person',
                    })
                    ->badge()
                    ->color(fn (?string $state): string => match($state) {
                        'manual' => 'info',
                        default => 'success',
                    }),
                Tables\Columns\TextColumn::make('adult_price')
                    ->label('Adult Price')
                    ->money('CHF')
                    ->placeholder('Regular')
                    ->visible(fn ($record): bool => $record?->pricing_mode !== 'manual'),
                Tables\Columns\TextColumn::make('child_price')
                    ->label('Child Price')
                    ->money('CHF')
                    ->placeholder('Adult price')
                    ->visible(fn ($record): bool => $record?->pricing_mode !== 'manual'),
                Tables\Columns\TextColumn::make('manual_prices')
                    ->label('Group Prices')
                    ->formatStateUsing(function ($state, $record): string {
                        if ($record->pricing_mode !== 'manual' || empty($state)) {
                            return '-';
                        }
                        $prices = is_array($state) ? $state : json_decode($state, true);
                        $formatted = [];
                        foreach ($prices as $size => $price) {
                            if ($price !== null && $price !== '') {
                                $formatted[] = "{$size}p: CHF " . number_format((float) $price, 2);
                            }
                        }
                        return implode(', ', array_slice($formatted, 0, 3)) . (count($formatted) > 3 ? '...' : '');
                    })
                    ->wrap()
                    ->visible(fn ($record): bool => $record?->pricing_mode === 'manual'),
                Tables\Columns\ToggleColumn::make('allow_direct_payment')
                    ->label('Direct Booking')
                    ->disabled(fn () => !$stripeConfigured),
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
