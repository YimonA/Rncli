import { PostItem, PostItemProps } from '../../entities/PostItem/types';

export interface PostListProps {
  data: PostItemProps[];
  refreshing: boolean;
  onRefresh: () => void;
}

export interface renderItemProps {
  item: PostItem;
  index: string;
}
