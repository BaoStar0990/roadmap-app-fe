/* eslint-disable @typescript-eslint/no-explicit-any */
import { Heart, MessageCircle, Share2, MoreVertical } from "lucide-react";

import chibi from "../../../assets/images/chibi.jpg";
import moto from "../../../assets/images/moto.jpg";
import { Link } from "react-router-dom";
import { useState, useRef, useEffect } from "react";

export default function FeedCard({ feed }: { feed: any }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuPosition, setMenuPosition] = useState({ x: 0, y: 0 });
  const menuRef = useRef(null);

  const handleMoreClick = (e: any) => {
    // Get click position relative to viewport
    const rect = e.currentTarget.getBoundingClientRect();
    setMenuPosition({ x: rect.right, y: rect.bottom });
    setMenuOpen(true);
  };

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: any) => {
      // if (menuRef.current && !menuRef.current.contains(e.target)) {
      console.log(e);
      if (menuRef.current) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="w-full max-w-2xl mx-auto bg-slate-900 rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 flex items-center justify-between border-b border-slate-700">
        <div className="flex items-center gap-3">
          {/* Avatar */}
          <Link to="/profile/johndoe">
            <img
              src={chibi}
              alt="Lionel Messi"
              className="w-12 h-12 rounded-full object-cover"
            />
          </Link>
          <div>
            <Link to="/profile/johndoe">
              <h3 className="font-semibold text-white">Lionel Messi</h3>
            </Link>

            <p className="text-sm text-slate-400">23h</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="text-blue-400 font-medium hover:text-blue-300 cursor-pointer transition">
            + Follow
          </button>
          <button
            className="p-2 hover:bg-slate-800 rounded-full transition cursor-pointer"
            onClick={handleMoreClick}
          >
            <MoreVertical size={20} className="text-slate-400" />
          </button>
        </div>
      </div>

      {/* Popup Menu */}
      {menuOpen && (
        <div
          ref={menuRef}
          style={{
            position: "fixed",
            top: menuPosition.y + 4, // small offset
            left: menuPosition.x - 150, // align to the right side of button
          }}
          className="w-40 bg-slate-900 border border-slate-700 rounded-lg shadow-lg z-50"
        >
          <button className="block w-full text-left px-4 py-2 text-sm text-white hover:bg-slate-800 transition">
            View Profile
          </button>
          <button className="block w-full text-left px-4 py-2 text-sm text-white hover:bg-slate-800 transition">
            Send Message
          </button>
          <button className="block w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-slate-800 transition">
            Block User
          </button>
        </div>
      )}

      {/* Content */}
      <div className="px-6 py-4">
        <h2 className="text-2xl font-bold text-white mb-4">{feed.title}</h2>

        <div className="space-y-3 text-slate-300 leading-relaxed">
          <p>{feed.content}</p>
        </div>

        {/* Image Section */}
        <div className="mt-6 rounded-2xl overflow-hidden">
          <img
            src={moto}
            alt="Roadmap image"
            className="w-full h-auto object-cover"
          />
        </div>

        {/* CTA Button */}
        <Link to="/">
          <button className="w-full mt-4 bg-slate-700 cursor-pointer hover:bg-slate-600 text-white font-medium py-3 rounded-full transition">
            Link to roadmap
          </button>
        </Link>
      </div>

      {/* Engagement Stats */}
      <div className="px-6 py-2 border-t border-slate-700 flex items-center justify-between text-slate-400">
        <div className="flex items-center gap-2">
          <div className="flex -space-x-1">
            <span className="text-sm">😂</span>
            <span className="text-sm">💔</span>
            <span className="text-sm">❤️</span>
          </div>
          <span className="text-sm">{feed.totalReactions}</span>
        </div>
        <span className="text-sm">{feed.totalComments} comments</span>
      </div>

      {/* Action Buttons */}
      <div className="px-6 py-1 border-t border-slate-700 flex items-center justify-around">
        <button className="flex items-center gap-2 cursor-pointer text-slate-400 hover:text-yellow-400 transition py-2 px-4 rounded hover:bg-slate-800/50 flex-1 justify-center">
          <Heart size={20} />
          <span className="text-sm font-medium">Like</span>
        </button>

        <button className="flex items-center gap-2 cursor-pointer text-slate-400 hover:text-blue-400 transition py-2 px-4 rounded hover:bg-slate-800/50 flex-1 justify-center">
          <MessageCircle size={20} />
          <span className="text-sm font-medium">Comments</span>
        </button>

        <button className="flex items-center gap-2 cursor-pointer text-slate-400 hover:text-green-400 transition py-2 px-4 rounded hover:bg-slate-800/50 flex-1 justify-center">
          <Share2 size={20} />
          <span className="text-sm font-medium">Share</span>
        </button>
      </div>
    </div>
  );
}
