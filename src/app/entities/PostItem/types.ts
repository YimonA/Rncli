export interface PostItemProps {
  item: PostItem;
}

export interface PostItem {
  _id: string;
  content: 'This is the content of the second post.';
  images: string[];
  user: {
    _id: string;
    name: string;
    profileImage: string;
  };
  shares: [];
  comments: [];
  commentCount: number;
  likeCount: number;
  createdAt: string;
}
