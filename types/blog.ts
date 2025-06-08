export interface Post {
    id: string;
    title: string;
    excerpt: string;
    content: string;
    coverImage: string;
    date: string;
    author: string;
    category: string;
    readTime: number;
    featured?: boolean;
  }
  
  export interface Category {
    id: string;
    name: string;
    slug: string;
    count: number;
  }