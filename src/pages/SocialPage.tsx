'use client';

import { useEffect, useRef, useState, useCallback, useDeferredValue } from "react";

import {
  Avatar,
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
import type { Reaction } from "../const/ReactionTypes";
import FeedDetailCard from "../components/SocialComponents/LandingPageComps/FeedDetailCard";
import { useAppDispatch } from "../store/hooks";
import { getUserRoadmap } from '../store/slices/roadmap/userRoadmapSlice.slice'
import { useNavigate } from "react-router-dom";
import { setNavigator } from "../helper/NavigateHelper";
import { useApi } from "../context/providers/useApi";
import { useSwitchTabDetect } from "../hooks/switch-tab.hook";
import { Search, X } from "lucide-react";
import type { UserResponse } from "../types/dto/user.dto";

import chibi from '../assets/images/chibi.jpg'

export default function SocialPage() {

  /**Search bar */

  const [searchValue, setSearchValue] = useState('');
  const [filteredResults, setFilteredResults] = useState<UserResponse[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  // Debounced API call
  useEffect(() => {
    if (!searchValue.trim()) {
      setFilteredResults([]);
      setShowDropdown(false);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);

    const debounceTimer = setTimeout(() => {
      // Simulated API call
      fetchSearchResults(searchValue);
    }, 500); // 500ms debounce delay

    return () => clearTimeout(debounceTimer);
  }, [searchValue]);

  // Simulated API call function
  const fetchSearchResults = async (query: string) => {
    try {

      const res = await feedService.searchUsers(query)

      if (res.data) {
        setFilteredResults(res.data);
        setShowDropdown(true);
        setIsLoading(false);
      }

    } catch (error) {
      console.error('API call failed:', error);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent): void => {
      const target = event.target;

      if (
        dropdownRef.current &&
        target instanceof Node &&
        !dropdownRef.current.contains(target)
      ) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleClear = () => {
    setSearchValue('');
    setShowDropdown(false);
  };

  const handleSelectItem = (uid: string) => {
    navigate(`/users/${uid}`)
    // setSearchValue(item.title);
    setShowDropdown(false);
  };

  /** */

  //Debounce for get feeds
  useSwitchTabDetect(() => {

    console.log("User returned to the website");
    getFeeds()

  });

  //Get current user
  const context = useApi();
  const userInfo = context?.userInfo;

  const navigate = useNavigate();

  useEffect(() => {
    setNavigator(navigate);
  }, [navigate]);

  const dispatch = useAppDispatch()

  const [feeds, setFeeds] = useState<FeedResponse[] | undefined>([]);
  const [reaction, setReaction] = useState<Reaction | null>(null);
  const prevReaction = useRef<Reaction | null>(null);

  const feedContainerRef = useRef<HTMLDivElement | null>(null);
  const [page, setPage] = useState<number>(1);
  const [pageSize] = useState<number>(10);
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);
  const [hasMore, setHasMore] = useState<boolean>(true);

  // FeedDetailCard open once
  const [detailOpen, setDetailOpen] = useState(false)
  const [selectedFeed, setSelectedFeed] = useState<FeedResponse | null>(null)

  //Handle feed reaction
  const handleLike = async (newReaction: Reaction | null, prevReaction: Reaction | null) => {

    console.log(prevReaction)

    if (feeds === undefined) return;
    for (const feed of feeds) {
      if (feed.id === newReaction?.feedId) {
        if (reaction?.emoji && reaction?.label) {
          await feedService.reactFeed(newReaction.feedId, { type: reaction.label });
          // if ((!prevReaction?.emoji && newReaction.emoji) || (prevReaction?.emoji && !newReaction.emoji)) {
          if (!feed.reactType) {
            setFeeds(
              feeds.map((feed: FeedResponse) =>
                feed.id === reaction.feedId ? feed.reactType ? feed : { ...feed, totalReactions: ++feed.totalReactions } : feed
              )
            );
          }
          setSelectedFeed(feeds.find((f: FeedResponse) => f.id === newReaction.feedId)!)
        }
        else {
          await feedService.unreactFeed(newReaction.feedId);
          setFeeds(
            feeds.map((feed: FeedResponse) =>
              feed.id === newReaction.feedId ? { ...feed, totalReactions: --feed.totalReactions } : feed
            )
          );
          setSelectedFeed(feeds.find((f: FeedResponse) => f.id === newReaction.feedId)!)
        }
        break;
      }
    }

    setFeeds(
      feeds.map((feed: FeedResponse) =>
        feed.id === reaction?.feedId ? { ...feed, reactType: reaction.label } : feed
      )
    );

    setSelectedFeed(prevFeed => {

      if (!prevFeed || !reaction) return prevFeed;

      return {
        ...prevFeed,
        reactType: reaction.label,
      };

    })

  };

  //Handle friend status
  const handleFriendRequest = (userId: string, status: boolean) => {
    if (feeds && feeds.length > 0) {
      setFeeds(prev =>
        prev?.map((feed) => {

          if (feed.creator?.uid === userId && feed.creator) {
            feed.creator.friendRequest = status;
          }

          return feed

        }));
    }
  }

  // Get feeds on landing page (supports pagination)
  const getFeeds = useCallback(async (pageParam: number = 1) => {
    try {
      if (pageParam === 1) {
        setIsLoadingMore(true);
      } else {
        setIsLoadingMore(true);
      }

      const resp = await feedService.getFeeds(pageParam, pageSize);
      const newFeeds = resp.data?.data || [];

      if (pageParam > 1) {
        setFeeds(prev => (prev ? [...prev, ...newFeeds] : newFeeds));
      } else {
        setFeeds(newFeeds);
      }

      setHasMore(newFeeds.length >= pageSize);
      setPage(pageParam);
    } catch (error) {
      console.error('Error fetching user data:', error);
    } finally {
      setIsLoadingMore(false);
    }
  }, [pageSize]);

  //Update user follow status
  const handleFollow = (uid: string, status: boolean) => {
    setFeeds(prevList => prevList?.map(feed => {
      if (feed.creator && feed.creator.uid == uid) {
        feed.creator.isFollowed = status
      }
      if (feed.sharedFeed && feed.sharedFeed.creator?.uid == uid) {
        feed.sharedFeed.creator.isFollowed = status
      }
      return feed
    }))
  }

  //Update user friend status
  const updateFriendStatus = (uid: string, status: boolean) => {
    setFeeds(prevList => prevList?.map(feed => {
      if (feed.creator && feed.creator.uid == uid) {
        feed.creator.isFriend = status
      }
      return feed
    }))
  }

  useEffect(() => {

    try {
      getFeeds(1);
      dispatch(getUserRoadmap());
    } catch (error) {
      console.log(error)
    }

  }, []);

  // Scroll handler for infinite scroll / pagination
  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.currentTarget;
    const threshold = 200; // px from bottom to trigger

    if (isLoadingMore || !hasMore) return;

    if (target.scrollHeight - target.scrollTop - target.clientHeight <= threshold) {
      // load next page
      setIsLoadingMore(true);
      const nextPage = page + 1;
      getFeeds(nextPage);
    }
  };

  useEffect(() => {
    handleLike(reaction, prevReaction.current);
    prevReaction.current = reaction;
  }, [reaction]);

  // useEffect(() => {
  //   console.log(detailOpen)
  //   console.log(selectedFeed)
  // }, [detailOpen])

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-7xl px-4 py-6">

        {/* Searchbar */}
        <div className="mb-8 w-full relative"
        ref={dropdownRef}
        >
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
              <Search className="text-gray-400" size={20} />
            </div>
            <input
              type="text"
              placeholder="Explore more about our community..."
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              onFocus={() => searchValue && setShowDropdown(true)}
              className="w-full pl-12 pr-12 py-3 bg-gray-900 border border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-white placeholder-gray-400"
            />
            {searchValue && (
              <button
                onClick={handleClear}
                className="absolute inset-y-0 right-0 flex items-center pr-4 hover:opacity-70 transition-opacity"
              >
                <X className="text-gray-400" size={18} />
              </button>
            )}
          </div>

          {/* Search Result */}
          {showDropdown && isLoading && (
            <div className="absolute w-full mt-2 bg-gray-900 rounded-xl shadow-lg border border-gray-700 p-4 z-10">
              <p className="text-gray-400 text-center">Loading...</p>
            </div>
          )}

          {showDropdown && !isLoading && filteredResults.length > 0 && (
            <div className="absolute w-full mt-2 bg-gray-900 rounded-xl shadow-lg border border-gray-700 max-h-96 overflow-y-auto z-10 scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-gray-800 hover:scrollbar-thumb-gray-500">
              {filteredResults.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleSelectItem(item.uid)}
                  className="w-full px-4 py-3 hover:bg-gray-800 transition-colors text-left border-b border-gray-700 last:border-b-0"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex gap-4">
                      <Avatar src={item.avatar && item.avatar.length > 0 ? item.avatar : chibi} alt={item.username} sx={{ width: 44, height: 44 }} />
                      <div>
                        <p className="text-white font-medium">{`${item.firstName} ${item.lastName}`}</p>
                        <p className="text-sm text-gray-400 mt-1">{item.email}</p>
                      </div>
                    </div>
                    <Search className="text-gray-600" size={16} />
                  </div>
                </button>
              ))}
            </div>
          )}
          {showDropdown && searchValue && filteredResults.length === 0 && (
            <div className="absolute w-full mt-2 bg-gray-900 rounded-xl shadow-lg border border-gray-700 p-4 z-10">
              <p className="text-gray-400 text-center">No results found</p>
            </div>
          )}
        </div>


        <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
          {/* Left Sidebar */}
          <div className="hidden md:block md:col-span-1">
            <div className="sticky top-6 space-y-4">
              <ProfileCard userInfo={userInfo} />
              <OptionMenu getFeeds={() => getFeeds()} userInfo={userInfo} />
            </div>
          </div>

          {/* Center Feed */}
          <div ref={feedContainerRef} onScroll={handleScroll} className="md:col-span-2 lg:col-span-2 overflow-y-auto scrollbar-hide h-screen space-y-4 pr-2">
            {feeds
              ? feeds.length > 0
                ?
                feeds.map((feed) => (
                  <FeedCard
                    key={feed.id}
                    feed={feed}
                    handleLike={(reaction) => {
                      setReaction(reaction)
                    }}
                    getFeeds={() => getFeeds()}
                    onOpenDetail={(feed?: FeedResponse) => {
                      if (!feed) return
                      setSelectedFeed(feed)
                    }}
                    setDetailOpen={(isOpen: boolean) => setDetailOpen(isOpen)}
                    openDetail={detailOpen}
                    selectedFeed={selectedFeed}
                    handleFriendRequest={handleFriendRequest}
                    handleFollow={handleFollow}
                    updateFriendStatus={updateFriendStatus}
                  />
                ))
                : <Typography variant="h6" sx={{ color: 'var(--text-primary)', textAlign: 'center', marginTop: '20px' }}>
                  No feeds available.
                </Typography>
              :
              <div className="max-w-2xl mx-auto bg-gray-900 rounded-lg overflow-hidden">
                <div className="p-4">
                  {/* Header with avatar and username */}
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 rounded-full bg-gray-700 animate-pulse"></div>
                    <div className="ml-3 flex-1">
                      <div className="h-5 w-32 bg-gray-700 rounded animate-pulse mb-2"></div>
                      <div className="h-4 w-16 bg-gray-700 rounded animate-pulse"></div>
                    </div>
                    <div className="h-8 w-20 bg-gray-700 rounded animate-pulse"></div>
                  </div>

                  {/* Post title */}
                  <div className="h-7 w-24 bg-gray-700 rounded animate-pulse mb-2"></div>

                  {/* Post description */}
                  <div className="h-5 w-20 bg-gray-700 rounded animate-pulse mb-4"></div>

                  {/* Image placeholder */}
                  <div className="w-full h-80 bg-gray-700 rounded-lg animate-pulse mb-4"></div>

                  {/* Link button */}
                  <div className="w-full h-12 bg-gray-700 rounded-lg animate-pulse mb-4"></div>

                  {/* Reaction icons and comment count */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <div className="w-6 h-6 rounded-full bg-gray-700 animate-pulse"></div>
                      <div className="w-6 h-6 rounded-full bg-gray-700 animate-pulse"></div>
                      <div className="w-6 h-6 rounded-full bg-gray-700 animate-pulse"></div>
                      <div className="h-4 w-6 bg-gray-700 rounded animate-pulse ml-1"></div>
                    </div>
                    <div className="h-4 w-24 bg-gray-700 rounded animate-pulse"></div>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex justify-around border-t border-gray-700 py-3">
                  <div className="h-8 w-20 bg-gray-700 rounded animate-pulse"></div>
                  <div className="h-8 w-24 bg-gray-700 rounded animate-pulse"></div>
                  <div className="h-8 w-20 bg-gray-700 rounded animate-pulse"></div>
                </div>
              </div>
            }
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

      {detailOpen && selectedFeed && (
        <FeedDetailCard
          feed={selectedFeed}
          onClose={() => setDetailOpen(false)}
          isDetailOpen={detailOpen}
          handleLike={(reaction) => {
            setReaction(reaction)
          }}
        />
      )}

    </div>
  );
}