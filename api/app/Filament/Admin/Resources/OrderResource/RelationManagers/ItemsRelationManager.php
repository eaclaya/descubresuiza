<?php

namespace App\Filament\Admin\Resources\OrderResource\RelationManagers;

use Filament\Resources\RelationManagers\RelationManager;
use Filament\Tables;
use Filament\Tables\Table;

class ItemsRelationManager extends RelationManager
{
    protected static string $relationship = 'items';

    protected static ?string $title = 'Order Items';

    public function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('tour.title')
                    ->label('Tour'),
                Tables\Columns\BadgeColumn::make('plan_type')
                    ->label('Plan')
                    ->colors([
                        'primary' => 'group',
                        'success' => 'private',
                    ])
                    ->formatStateUsing(fn (string $state): string => match ($state) {
                        'group' => 'Group',
                        'private' => 'Private',
                        default => ucfirst($state),
                    }),
                Tables\Columns\TextColumn::make('tour_date')
                    ->label('Date')
                    ->date(),
                Tables\Columns\TextColumn::make('adults')
                    ->label('Adults'),
                Tables\Columns\TextColumn::make('children')
                    ->label('Children'),
                Tables\Columns\TextColumn::make('participants')
                    ->label('Total'),
                Tables\Columns\TextColumn::make('special_requests')
                    ->label('Special Requests')
                    ->limit(50)
                    ->toggleable(isToggledHiddenByDefault: true),
            ]);
    }
}
