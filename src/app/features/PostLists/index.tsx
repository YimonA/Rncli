import { FlatList, RefreshControl, View } from 'react-native';
import React, { FC, useCallback } from 'react';
import { PostItem } from '../../entities';
import { PostListProps, renderItemProps } from './types';
import { PostItem as PostItemItemProps } from '../../entities/PostItem/types';

const PostLists: FC<PostListProps> = ({ data, refreshing, onRefresh }) => {
  const renderItem = ({ item }: renderItemProps) => {
    return <PostItem item={item} />;
  };
  const keyExtractor = useCallback(
    (item: PostItemItemProps, index: string) => item?._id || index?.toString(),
    [],
  );
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: '#eee',
      }}
    >
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        refreshing={refreshing}
        contentContainerStyle={{
          paddingBottom: 0,
        }}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#ff0000" // Red tint color
            //tintColor="#007AFF" // iOS spinner color
            colors={['#007AFF']} // Android spinner colors
            title="Pull to refresh" // optional text (iOS only)
            titleColor="#007AFF" // optional text color (iOS only)
          />
        }
      />
    </View>
  );
};

export default PostLists;
