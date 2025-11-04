'use client';

import { useEffect, useState } from "react";

import {
  Card,
  CardContent,
  Typography,
} from '@mui/material';

import ProfileCard from "../components/SocialComponents/LandingPageComps/ProfileCard";
import FeedCard from "../components/SocialComponents/LandingPageComps/FeedCard";
import OptionMenu from "../components/SocialComponents/LandingPageComps/OptionMenu";
import SuggestionPeople from "../components/SocialComponents/LandingPageComps/SuggestionPeople";
import SuggestionFeed from "../components/SocialComponents/LandingPageComps/SuggestionFeed";
import { feedService } from "../features/social-network/apis/feed.service";

const mockPosts = [
  {
    id: 1,
    author: 'Lionel Messi',
    handle: '@leomessi',
    time: '23h',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
    title: 'Title for a feed about roadmap',
    content: `Ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu semean sed diam urna tempor. Pulvinar vitamus fingiilla lacus nec meibus bibendum egestas. Laculus massa nisi malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu...`,
    image: '/placeholder.svg?key=mmnsq',
    likes: 999,
    comments: 999,
    liked: false,
  },
  {
    id: 2,
    author: 'Cristiano Ronaldo',
    handle: '@cr7',
    time: '2h',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ronaldo',
    title: 'Training never stops 💪',
    content: `Consistency is key. Every single day is a new opportunity to improve, to grow, and to push beyond your limits.`,
    image: '/placeholder.svg?key=cr7',
    likes: 742,
    comments: 213,
    liked: true,
  },
  {
    id: 3,
    author: 'Elon Musk',
    handle: '@elonmusk',
    time: '5h',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Elon',
    title: 'Starship test update 🚀',
    content: `Starship launch window opens next week. This is the most complex test yet — expecting some challenges but making great progress.`,
    image: '/placeholder.svg?key=starship',
    likes: 5400,
    comments: 1023,
    liked: true,
  },
  {
    id: 4,
    author: 'Taylor Swift',
    handle: '@taylorswift',
    time: '12h',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Taylor',
    title: 'Midnight thoughts 💫',
    content: `Writing new lyrics tonight — there’s something magical about creating music under the stars.`,
    image: '/placeholder.svg?key=tay',
    likes: 2200,
    comments: 654,
    liked: false,
  },
  {
    id: 5,
    author: 'Mark Zuckerberg',
    handle: '@zuck',
    time: '1d',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Zuck',
    title: 'Meta Horizon Update',
    content: `Excited to share our next phase of immersive experiences in Meta Horizon — blending real and virtual worlds seamlessly.`,
    image: '/placeholder.svg?key=meta',
    likes: 890,
    comments: 310,
    liked: false,
  },
  {
    id: 6,
    author: 'Emma Watson',
    handle: '@emmawatson',
    time: '3d',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma',
    title: 'Sustainability in Fashion 🌿',
    content: `Fashion should empower, not exploit. Supporting eco-friendly brands and sustainable production is the way forward.`,
    image: '/placeholder.svg?key=eco',
    likes: 1345,
    comments: 198,
    liked: true,
  },
  {
    id: 7,
    author: 'Bill Gates',
    handle: '@billgates',
    time: '6h',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bill',
    title: 'AI and Global Health',
    content: `AI will be a game-changer in improving access to medical care worldwide — from early diagnosis to efficient data management.`,
    image: '/placeholder.svg?key=aihealth',
    likes: 2765,
    comments: 512,
    liked: false,
  },
  {
    id: 8,
    author: 'LeBron James',
    handle: '@kingjames',
    time: '8h',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=LeBron',
    title: 'Back in the gym 🏀',
    content: `Every season brings new goals. Time to grind, time to shine.`,
    image: '/placeholder.svg?key=lbj',
    likes: 3500,
    comments: 480,
    liked: true,
  },
  {
    id: 9,
    author: 'Sundar Pichai',
    handle: '@sundarpichai',
    time: '15h',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sundar',
    title: 'Google I/O Preview 🌐',
    content: `Excited about what’s coming to Android and AI this year — innovation that helps everyone, everywhere.`,
    image: '/placeholder.svg?key=io',
    likes: 1875,
    comments: 299,
    liked: false,
  },
  {
    id: 10,
    author: 'Oprah Winfrey',
    handle: '@oprah',
    time: '1d',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Oprah',
    title: 'Reflections ✨',
    content: `Gratitude turns what we have into enough. Take a moment today to appreciate the small blessings.`,
    image: '/placeholder.svg?key=gratitude',
    likes: 4100,
    comments: 879,
    liked: true,
  },
];


export default function SocialPage() {
  
  const [feeds, setFeeds] = useState(mockPosts);

  // const handleLike = (postId: number) => {
  //   setPosts(
  //     posts.map((post) =>
  //       post.id === postId ? { ...post, liked: !post.liked } : post
  //     )
  //   );
  // };

  useEffect(() => {
    
    (async () => {
      try {
        const feeds = await feedService.getFeeds();
        console.log('Fetched feeds:', feeds);
        setFeeds(feeds.data.data.feeds);
      } catch (error) {
        console.error('Error fetching user data:', error);
      }
    })();

  }, []);

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-7xl px-4 py-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
          {/* Left Sidebar */}
          <div className="hidden md:block md:col-span-1">
            <div className="sticky top-6 space-y-4">
              <ProfileCard />
              <OptionMenu />
            </div>
          </div>

          {/* Center Feed */}
          <div className="md:col-span-2 lg:col-span-2 overflow-y-auto scrollbar-hide h-screen space-y-4 pr-2">
            {feeds.map((feed) => (
              <FeedCard
                key={feed.id}
                feed={feed}
              // post={post}
              // onLike={() => handleLike(post.id)}
              />
            ))}
          </div>

          {/* Right Sidebar */}
          <div className="hidden md:block md:col-span-1">
            <div className="h-screen overflow-y-auto scrollbar-hide space-y-6 pr-2">
              <SuggestionPeople />
              <SuggestionFeed />

              <div className="space-y-2 px-4 text-center">
                <div className="flex flex-wrap justify-center gap-4 text-xs">
                  <a href="#" className="text-(--text-primary) hover:underline">
                    Term of Service
                  </a>
                  <a href="#" className="text-(--text-primary) hover:underline">
                    Privacy Policy
                  </a>
                </div>
                <div className="flex flex-wrap justify-center gap-4 text-xs">
                  <a href="#" className="text-(--text-primary) hover:underline">
                    Accessibility
                  </a>
                  <a href="#" className="text-(--text-primary) hover:underline">
                    User Agreement
                  </a>
                </div>
              </div>

              <Card className="bg-slate-800/50 backdrop-blur border border-slate-700">
                <CardContent className="flex items-center justify-center h-32">
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    Ads
                  </Typography>
                </CardContent>
              </Card>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}