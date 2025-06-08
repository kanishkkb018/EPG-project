'use client';

import React from 'react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CalendarDays } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Post } from '@/types/blog';

interface BlogCardProps {
  post: Post;
  onOpenModal?: (post: Post) => void;
}

const BlogCard: React.FC<BlogCardProps> = ({ post, onOpenModal }) => {
  const router = useRouter();

  const handleClick = () => {
    if (onOpenModal) {
      onOpenModal(post);
    } else {
      router.push(`/blog/${post.id}`);
    }
  };

  return (
    <Card 
      className="overflow-hidden card-hover border-none rounded-xl cursor-pointer" 
      onClick={handleClick}
    >
      <div className="h-48 overflow-hidden">
        <img 
          src={post.coverImage} 
          alt={post.title} 
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
      </div>
      <CardContent className="pt-6">
        <div className="flex items-center gap-2 mb-3">
          <Badge variant="outline" className="bg-rolex-green/10 text-rolex-green border-rolex-green/20">
            {post.category}
          </Badge>
          <div className="flex items-center text-muted-foreground text-xs">
            <CalendarDays className="h-3 w-3 mr-1" />
            {post.date}
          </div>
        </div>
        <h3 className="text-xl font-bold mb-2 line-clamp-2 text-balance">{post.title}</h3>
        <p className="text-muted-foreground line-clamp-3">{post.excerpt}</p>
      </CardContent>
      <CardFooter className="text-sm flex justify-between border-t pt-4">
        <span className="font-medium">{post.author}</span>
        <span className="text-muted-foreground">{post.readTime} min read</span>
      </CardFooter>
    </Card>
  );
};

export default BlogCard;
