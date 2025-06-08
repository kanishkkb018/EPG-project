import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CalendarDays, User, TrendingUp, ArrowRight } from 'lucide-react';
import { Post } from '@/types/blog';
import Link from 'next/link';
import { Separator } from '@/components/ui/separator';

interface BlogModalProps {
  post: Post | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const BlogModal: React.FC<BlogModalProps> = ({ post, open, onOpenChange }) => {
  if (!post) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-3xl max-h-[90vh] overflow-y-auto bg-background/95 backdrop-blur-md border border-border/50 shadow-lg">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-rolex-green to-blue-accent bg-clip-text text-transparent">
            {post.title}
          </DialogTitle>
          <DialogDescription className="flex flex-wrap items-center gap-4 mt-2">
            <div className="flex items-center gap-1">
              <User className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">{post.author}</span>
            </div>
            <div className="flex items-center gap-1">
              <CalendarDays className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">{post.date}</span>
            </div>
            <Badge className="bg-rolex-green hover:bg-rolex-green/90 shadow-sm">
              {post.category}
            </Badge>
          </DialogDescription>
        </DialogHeader>
        
        <div className="mt-4 space-y-6">
          <div className="relative group overflow-hidden rounded-xl">
            <img
              src={post.coverImage}
              alt={post.title}
              className="w-full h-72 object-cover rounded-xl transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-70"></div>
          </div>
          
          <div className="space-y-5 text-balance">
            <p className="text-lg font-medium leading-relaxed">{post.excerpt}</p>
            
            <Separator className="my-6" />
            
            <p className="leading-relaxed">{post.content}</p>
            
            <div className="flex items-center gap-3 p-5 rounded-xl bg-gradient-to-r from-rolex-green/10 to-blue-accent/10 backdrop-blur-sm border border-rolex-green/20 mt-6">
              <TrendingUp className="h-6 w-6 text-rolex-green" />
              <div>
                <h4 className="font-semibold">Market Insight</h4>
                <p className="text-sm text-muted-foreground">Always conduct thorough research before making investment decisions in volatile markets.</p>
              </div>
            </div>
            
            <div className="flex justify-end pt-4 border-t">
              <Link href={`/blog/${post.id}`}>
                <Button className="bg-gradient-to-r from-rolex-green to-blue-accent hover:opacity-90 transition-opacity shadow-md group">
                  View Full Analysis
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default BlogModal;
