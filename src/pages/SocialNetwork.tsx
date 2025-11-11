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
import type { FeedResponse } from "../types/dto/feed.dto";

export default function SocialPage() {

  const [feeds, setFeeds] = useState<FeedResponse[]>([]);
  const [reaction, setReaction] = useState();

  const handleLike = async (reaction: any) => {

    for (let feed of feeds) {
      if (feed.id === reaction.feedId) {
        if (reaction?.emoji) {
          await feedService.reactFeed(reaction.feedId, { type: reaction.label });
          setFeeds(
            feeds.map((feed: any) =>
              feed.id === reaction.feedId ? { ...feed, totalReactions: ++feed.totalReactions } : feed
            )
          );
        }
        else {
          await feedService.unreactFeed(reaction.feedId);
          setFeeds(
            feeds.map((feed: any) =>
              feed.id === reaction.feedId ? { ...feed, totalReactions: --feed.totalReactions } : feed
            )
          );
        }
        break;
      }
    }

    setFeeds(
      feeds.map((feed: any) =>
        feed.id === reaction.feedId ? { ...feed, reactType: reaction.label } : feed
      )
    );
  };

  const getFeeds = async () => {
    try {
      const feeds = await feedService.getFeeds();
      setFeeds(feeds.data.data.feeds);
    } catch (error) {
      console.error('Error fetching user data:', error);
    }
  }

  useEffect(() => {

    (getFeeds)();

  }, []);

  useEffect(() => {
    handleLike(reaction);
  }, [reaction]);

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-7xl px-4 py-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
          {/* Left Sidebar */}
          <div className="hidden md:block md:col-span-1">
            <div className="sticky top-6 space-y-4">
              <ProfileCard />
              <OptionMenu getFeeds={() => getFeeds()} />
            </div>
          </div>

          {/* Center Feed */}
          <div className="md:col-span-2 lg:col-span-2 overflow-y-auto scrollbar-hide h-screen space-y-4 pr-2">
            {feeds.map((feed) => (
              <FeedCard
                key={feed.id}
                feed={feed}
                handleLike={(reaction) => {
                  setReaction(reaction)
                }}
                getFeeds={() => getFeeds()}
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