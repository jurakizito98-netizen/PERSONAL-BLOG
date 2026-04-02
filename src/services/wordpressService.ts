/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BlogPost } from '../constants';

const SITE_ID = 'juradoco.wordpress.com';
const API_BASE = `https://public-api.wordpress.com/rest/v1.1/sites/${SITE_ID}`;

export interface WordPressPost {
  ID: number;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: {
    name: string;
  };
  categories: Record<string, { name: string }>;
  featured_image: string;
}

export async function fetchWordPressPosts(): Promise<BlogPost[]> {
  try {
    const response = await fetch(`${API_BASE}/posts`);
    if (!response.ok) throw new Error('Failed to fetch WordPress posts');
    const data = await response.json();
    
    return data.posts.map((post: WordPressPost) => ({
      id: post.ID.toString(),
      title: post.title,
      excerpt: post.excerpt.replace(/<[^>]*>?/gm, '').substring(0, 150) + '...',
      content: post.content,
      date: new Date(post.date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      }),
      author: post.author.name,
      category: Object.values(post.categories)[0]?.name || 'Uncategorized',
      image: post.featured_image || `https://picsum.photos/seed/${post.ID}/800/450`,
      readTime: `${Math.ceil(post.content.split(' ').length / 200)} min read`
    }));
  } catch (error) {
    console.error('Error fetching WordPress posts:', error);
    return [];
  }
}

export async function fetchWordPressPostById(id: string): Promise<BlogPost | null> {
  try {
    const response = await fetch(`${API_BASE}/posts/${id}`);
    if (!response.ok) throw new Error('Failed to fetch WordPress post');
    const post: WordPressPost = await response.json();
    
    return {
      id: post.ID.toString(),
      title: post.title,
      excerpt: post.excerpt.replace(/<[^>]*>?/gm, '').substring(0, 150) + '...',
      content: post.content,
      date: new Date(post.date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      }),
      author: post.author.name,
      category: Object.values(post.categories)[0]?.name || 'Uncategorized',
      image: post.featured_image || `https://picsum.photos/seed/${post.ID}/800/450`,
      readTime: `${Math.ceil(post.content.split(' ').length / 200)} min read`
    };
  } catch (error) {
    console.error(`Error fetching WordPress post ${id}:`, error);
    return null;
  }
}
