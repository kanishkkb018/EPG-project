import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Post } from '@/types/blog';
import { CalendarDays } from 'lucide-react';

interface FeaturedPostProps {
  post: Post;
  onOpenModal: (post: Post) => void;
}

const FeaturedPost: React.FC<FeaturedPostProps> = ({ post, onOpenModal }) => {
  return (
    <div className="relative overflow-hidden rounded-2xl ">
      <img 
        src={post.coverImage} 
        alt={post.title} 
        className="absolute w-full h-full object-cover  "
      />
      
      <div className="relative z-10 p-8 md:p-12 flex flex-col min-h-[500px] text-white">
        <div className="mt-auto max-w-2xl">
          <div className="flex items-center gap-4 mb-4">
            <Badge className="bg-rolex-green hover:bg-rolex-green/90">
              {post.category}
            </Badge>
            <div className="flex items-center text-white/80 text-sm">
              <CalendarDays className="h-4 w-4 mr-1" />
              {post.date}
            </div>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{post.title}</h2>
          <p className="text-lg text-white/80 mb-6">{post.excerpt}</p>
          
          <div className="flex items-center gap-4">
            <Button 
              onClick={() => onOpenModal(post)}
              className="bg-white text-black hover:bg-white/90"
            >
              Read Article
            </Button>
            <div className="flex items-center text-sm">
              <span className="font-medium mr-2">{post.author}</span>
              <span className="text-white/70">{post.readTime} min read</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturedPost;
