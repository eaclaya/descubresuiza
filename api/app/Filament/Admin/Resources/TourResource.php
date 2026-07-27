<?php

namespace App\Filament\Admin\Resources;

use App\Filament\Admin\Resources\TourResource\Pages;
use App\Filament\Admin\Resources\TourResource\RelationManagers;
use App\Models\Tour;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\SoftDeletingScope;

class TourResource extends Resource
{
    protected static ?string $model = Tour::class;

    protected static ?string $navigationIcon = 'heroicon-o-rectangle-stack';

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                Forms\Components\TextInput::make('title')
                    ->required()
                    ->maxLength(255),
                Forms\Components\TextInput::make('slug')
                    ->required()
                    ->maxLength(255),
                Forms\Components\Textarea::make('description')
                    ->required()
                    ->columnSpanFull(),
                Forms\Components\TextInput::make('short_description')
                    ->maxLength(500),
                Forms\Components\Repeater::make('features')
                    ->label('Tour Features')
                    ->simple(
                        Forms\Components\TextInput::make('feature')
                            ->label('')
                            ->required()
                            ->maxLength(255)
                            ->placeholder('Enter tour feature')
                    )
                    ->defaultItems(0)
                    ->addActionLabel('Add Feature')
                    ->reorderable()
                    ->columnSpanFull()
                    ->helperText('Add the main features and highlights of this tour (drag to reorder)'),
                Forms\Components\Repeater::make('activities')
                    ->label('Activities')
                    ->simple(
                        Forms\Components\TextInput::make('activity')
                            ->label('')
                            ->required()
                            ->maxLength(255)
                            ->placeholder('Enter activity')
                    )
                    ->defaultItems(0)
                    ->addActionLabel('Add Activity')
                    ->reorderable()
                    ->columnSpanFull()
                    ->helperText('Add activities included in this tour'),
                Forms\Components\Repeater::make('faq')
                    ->label('Frequently Asked Questions')
                    ->schema([
                        Forms\Components\TextInput::make('question')
                            ->label('Question')
                            ->required()
                            ->maxLength(255),
                        Forms\Components\Textarea::make('answer')
                            ->label('Answer')
                            ->required()
                            ->rows(3),
                    ])
                    ->defaultItems(0)
                    ->addActionLabel('Add FAQ')
                    ->reorderable()
                    ->columnSpanFull()
                    ->collapsible()
                    ->helperText('Add frequently asked questions about this tour'),
                Forms\Components\Repeater::make('stops')
                    ->label('Tour Stops')
                    ->schema([
                        Forms\Components\TextInput::make('title')
                            ->label('Stop Title')
                            ->required()
                            ->maxLength(255),
                        Forms\Components\TextInput::make('duration')
                            ->label('Duration')
                            ->maxLength(50)
                            ->placeholder('e.g., 1 hora'),
                        Forms\Components\Textarea::make('description')
                            ->label('Description')
                            ->required()
                            ->rows(3),
                        Forms\Components\Toggle::make('includes_entry')
                            ->label('Includes Entry')
                            ->default(false),
                    ])
                    ->defaultItems(0)
                    ->addActionLabel('Add Stop')
                    ->reorderable()
                    ->columnSpanFull()
                    ->collapsible()
                    ->helperText('Add stops and destinations in this tour itinerary'),
                Forms\Components\Repeater::make('included_services')
                    ->label('Included Services')
                    ->simple(
                        Forms\Components\TextInput::make('service')
                            ->label('')
                            ->required()
                            ->maxLength(255)
                            ->placeholder('Enter included service')
                    )
                    ->defaultItems(0)
                    ->addActionLabel('Add Service')
                    ->reorderable()
                    ->columnSpanFull()
                    ->helperText('Add services included in the tour price'),
                Forms\Components\Repeater::make('not_included_services')
                    ->label('Not Included Services')
                    ->simple(
                        Forms\Components\TextInput::make('service')
                            ->label('')
                            ->required()
                            ->maxLength(255)
                            ->placeholder('Enter not included service')
                    )
                    ->defaultItems(0)
                    ->addActionLabel('Add Service')
                    ->reorderable()
                    ->columnSpanFull()
                    ->helperText('Add services NOT included in the tour price'),
                Forms\Components\TextInput::make('duration_days')
                    ->required()
                    ->numeric()
                    ->default(1),
                Forms\Components\TextInput::make('duration_hours')
                    ->numeric(),
                Forms\Components\TextInput::make('max_participants')
                    ->required()
                    ->numeric()
                    ->default(10),
                Forms\Components\TextInput::make('min_participants')
                    ->required()
                    ->numeric()
                    ->default(1),
                Forms\Components\TextInput::make('difficulty')
                    ->required()
                    ->maxLength(50)
                    ->default('moderate'),
                Forms\Components\TextInput::make('category')
                    ->required()
                    ->maxLength(50),
                Forms\Components\TextInput::make('base_price')
                    ->required()
                    ->numeric(),
                Forms\Components\TextInput::make('currency')
                    ->required()
                    ->maxLength(3)
                    ->default('CHF'),
                Forms\Components\Toggle::make('is_active')
                    ->required(),
                Forms\Components\Toggle::make('is_featured')
                    ->required(),
                Forms\Components\TextInput::make('sort_order')
                    ->required()
                    ->numeric()
                    ->default(0),
                Forms\Components\FileUpload::make('featured_image_url')
                    ->label('Featured Image')
                    ->image()
                    ->disk('do')
                    ->directory('tours/featured')
                    ->visibility('public')
                    ->imageEditor()
                    ->maxSize(5120)
                    ->columnSpanFull(),
                Forms\Components\TextInput::make('meta_title')
                    ->maxLength(255),
                Forms\Components\TextInput::make('meta_description')
                    ->maxLength(500),
                Forms\Components\Textarea::make('seo_keywords')
                    ->columnSpanFull(),
                Forms\Components\Section::make('Translations')
                    ->description('Add localized content. Spanish is the default language.')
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
                                Forms\Components\TextInput::make('slug')
                                    ->label('Localized Slug')
                                    ->maxLength(255)
                                    ->helperText('Optional per-locale slug'),
                                Forms\Components\TextInput::make('title')
                                    ->required()
                                    ->maxLength(255),
                                Forms\Components\TextInput::make('short_description')
                                    ->maxLength(500),
                                Forms\Components\Textarea::make('description')
                                    ->rows(4),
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
                                Forms\Components\Repeater::make('activities')
                                    ->label('Activities')
                                    ->simple(
                                        Forms\Components\TextInput::make('activity')
                                            ->label('')
                                            ->maxLength(255)
                                    )
                                    ->defaultItems(0)
                                    ->addActionLabel('Add Activity')
                                    ->reorderable(),
                                Forms\Components\Repeater::make('faq')
                                    ->label('FAQ')
                                    ->schema([
                                        Forms\Components\TextInput::make('question')
                                            ->maxLength(255)
                                            ->required(),
                                        Forms\Components\Textarea::make('answer')
                                            ->rows(3)
                                            ->required(),
                                    ])
                                    ->defaultItems(0)
                                    ->addActionLabel('Add Question')
                                    ->reorderable(),
                                Forms\Components\Repeater::make('stops')
                                    ->label('Stops')
                                    ->schema([
                                        Forms\Components\TextInput::make('title')
                                            ->maxLength(255)
                                            ->required(),
                                        Forms\Components\TextInput::make('duration')
                                            ->maxLength(50),
                                        Forms\Components\Textarea::make('description')
                                            ->rows(3)
                                            ->required(),
                                        Forms\Components\Toggle::make('includes_entry')
                                            ->label('Includes Entry')
                                            ->default(false),
                                    ])
                                    ->defaultItems(0)
                                    ->addActionLabel('Add Stop')
                                    ->reorderable()
                                    ->collapsible(),
                                Forms\Components\Repeater::make('included_services')
                                    ->label('Included Services')
                                    ->simple(
                                        Forms\Components\TextInput::make('service')
                                            ->label('')
                                            ->maxLength(255)
                                    )
                                    ->defaultItems(0)
                                    ->addActionLabel('Add Service')
                                    ->reorderable(),
                                Forms\Components\Repeater::make('not_included_services')
                                    ->label('Not Included Services')
                                    ->simple(
                                        Forms\Components\TextInput::make('service')
                                            ->label('')
                                            ->maxLength(255)
                                    )
                                    ->defaultItems(0)
                                    ->addActionLabel('Add Service')
                                    ->reorderable(),
                                Forms\Components\TextInput::make('meta_title')
                                    ->maxLength(255),
                                Forms\Components\TextInput::make('meta_description')
                                    ->maxLength(500),
                                Forms\Components\Textarea::make('seo_keywords')
                                    ->label('SEO Keywords')
                                    ->rows(2),
                            ])
                            ->collapsed()
                            ->addActionLabel('Add Translation')
                            ->columnSpanFull(),
                    ])
                    ->collapsed(),
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('title')
                    ->searchable(),
                Tables\Columns\TextColumn::make('slug')
                    ->searchable(),
                Tables\Columns\TextColumn::make('short_description')
                    ->searchable(),
                Tables\Columns\TextColumn::make('features')
                    ->badge()
                    ->separator(',')
                    ->limit(3)
                    ->tooltip(function ($record) {
                        if (!$record->features || count($record->features) <= 3) {
                            return null;
                        }
                        return implode(', ', array_slice($record->features, 3));
                    })
                    ->formatStateUsing(fn ($state) => is_array($state) ? count($state) . ' features' : '-'),
                Tables\Columns\TextColumn::make('duration_days')
                    ->numeric()
                    ->sortable(),
                Tables\Columns\TextColumn::make('duration_hours')
                    ->numeric()
                    ->sortable(),
                Tables\Columns\TextColumn::make('max_participants')
                    ->numeric()
                    ->sortable(),
                Tables\Columns\TextColumn::make('min_participants')
                    ->numeric()
                    ->sortable(),
                Tables\Columns\TextColumn::make('difficulty')
                    ->searchable(),
                Tables\Columns\TextColumn::make('category')
                    ->searchable(),
                Tables\Columns\TextColumn::make('base_price')
                    ->numeric()
                    ->sortable(),
                Tables\Columns\TextColumn::make('currency')
                    ->searchable(),
                Tables\Columns\IconColumn::make('is_active')
                    ->boolean(),
                Tables\Columns\IconColumn::make('is_featured')
                    ->boolean(),
                Tables\Columns\TextColumn::make('sort_order')
                    ->numeric()
                    ->sortable(),
                Tables\Columns\TextColumn::make('meta_title')
                    ->searchable(),
                Tables\Columns\TextColumn::make('meta_description')
                    ->searchable(),
                Tables\Columns\TextColumn::make('created_at')
                    ->dateTime()
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),
                Tables\Columns\TextColumn::make('updated_at')
                    ->dateTime()
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),
                Tables\Columns\TextColumn::make('deleted_at')
                    ->dateTime()
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),
            ])
            ->reorderable('sort_order')
            ->defaultSort('sort_order', 'asc')
            ->filters([
                //
            ])
            ->actions([
                Tables\Actions\EditAction::make(),
            ])
            ->bulkActions([
                Tables\Actions\BulkActionGroup::make([
                    Tables\Actions\DeleteBulkAction::make(),
                ]),
            ]);
    }

    public static function getRelations(): array
    {
        return [
            RelationManagers\ImagesRelationManager::class,
            RelationManagers\PricingRelationManager::class,
        ];
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListTours::route('/'),
            'create' => Pages\CreateTour::route('/create'),
            'edit' => Pages\EditTour::route('/{record}/edit'),
        ];
    }
}
