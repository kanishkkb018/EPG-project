"use client"

import React, { useState } from 'react';
import { posts } from '@/data/mockData';
// import Header from '@/components/Header';
// import Footer from '@/components/Footer';
import FeaturedPost from '@/components/ui/featuredPost';
import BlogCard from '@/components/ui/blogCard';
import BlogModal from '@/components/ui/BlogModal';
import { Post } from '@/types/blog';
import { ChevronRight, TrendingUp, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import  Link  from 'next/link';

const Index = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  
  const featuredPost = posts.find(post => post.featured) || posts[0];
  const recentPosts = posts.filter(post => post.id !== featuredPost.id).slice(0, 6);
  
  const handleOpenModal = (post: Post) => {
    setSelectedPost(post);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-black flex flex-col">
      {/* <Header /> */}
      
      <main className="flex-grow px-20">
        {/* Hero Section */}
        <section className="blog-container py-8">
          <FeaturedPost post={featuredPost} onOpenModal={handleOpenModal} />
          
          {/* Market Insights Section */}
          <div className="mt-16 relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-rolex-green/20 to-blue-accent/20 blur-md"></div>
            <div className="flex items-center justify-between mb-8 relative">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-6 w-6 text-rolex-green" />
                <h2 className="text-2xl font-bold bg-gradient-to-r from-rolex-green to-blue-accent bg-clip-text text-transparent">
                  Market Insights
                </h2>
              </div>
              <Link 
                href="/blog" 
                className="flex items-center gap-1 text-blue-accent hover:text-blue-accent/80 transition-colors"
              >
                View All
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative">
              {recentPosts.map((post) => (
                <BlogCard 
                  key={post.id} 
                  post={post} 
                  onOpenModal={handleOpenModal}
                />
              ))}
            </div>
          </div>
          
          {/* Newsletter Section */}
          <div className="mt-20 relative">
            <div className="absolute inset-0 bg-gradient-to-r from-rolex-green/10 to-blue-accent/10 rounded-3xl"></div>
            <div className="relative backdrop-blur-sm rounded-3xl overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-accent/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-rolex-green/10 rounded-full translate-y-1/2 -translate-x-1/2"></div>
              
              <div className="p-10 text-center relative z-10">
                <div className="flex justify-center mb-4">
                  <div className="bg-background/80 backdrop-blur-sm p-3 rounded-full shadow-lg">
                    <Mail className="h-8 w-8 text-rolex-green" />
                  </div>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold mb-4 bg-gradient-to-r from-rolex-green to-blue-accent bg-clip-text text-transparent">
                  Subscribe to Our Financial Analytics
                </h2>
                <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                  Stay ahead of market trends with exclusive financial insights, expert analysis, and investment opportunities.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                  <input 
                    type="email" 
                    placeholder="Your email address" 
                    className="px-5 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-rolex-green flex-grow bg-background/60 backdrop-blur-sm"
                  />
                  <Button className="bg-gradient-to-r from-rolex-green to-blue-accent hover:opacity-90 transition-opacity px-6 py-6 rounded-xl">
                    Subscribe
                  </Button>
                </div>
              </div>
            </div>
          </div>
          
          {/* Quick Links Section */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="col-span-1 glass-card p-6 rounded-xl">
              <h3 className="text-xl font-semibold mb-4">Latest Market News</h3>
              <Link 
                href="/stocks" 
                className="flex items-center text-rolex-green hover:text-rolex-green/80 transition-colors"
              >
                View Live Markets
                <ChevronRight className="h-4 w-4 ml-1" />
              </Link>
            </div>
            
            <div className="col-span-1 glass-card p-6 rounded-xl">
              <h3 className="text-xl font-semibold mb-4">Trading Resources</h3>
              <Link 
                href="/blog" 
                className="flex items-center text-rolex-green hover:text-rolex-green/80 transition-colors"
              >
                Read Investment Guides
                <ChevronRight className="h-4 w-4 ml-1" />
              </Link>
            </div>
            
            <div className="col-span-1 glass-card p-6 rounded-xl">
              <h3 className="text-xl font-semibold mb-4">Portfolio Analysis</h3>
              <Link 
                href="/admin" 
                className="flex items-center text-rolex-green hover:text-rolex-green/80 transition-colors"
              >
                Try Our Tools
                <ChevronRight className="h-4 w-4 ml-1" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      
      {/* <Footer /> */}
      
      <BlogModal 
        post={selectedPost} 
        open={modalOpen} 
        onOpenChange={setModalOpen}
      />
    </div>
  );
};

export default Index;
