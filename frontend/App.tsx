import React, { useState, useEffect } from "react";
import { Section, Post } from "./types";
import Sidebar from "./components/Sidebar";
import BottomNav from "./components/BottomNav";
import TrendingSidebar from "./components/TrendingSidebar";
import HomeView from "./views/Home";
import FunsView from "./views/Funs";
import StudyView from "./views/Study";
import AlertsView from "./views/Alerts";
import ProfileView from "./views/Profile";
import CreatePostView from "./views/CreatePost";
import API from "./api";

const App: React.FC = () => {
  const [currentSection, setCurrentSection] = useState<Section>("home");
  const [isMobile, setIsMobile] = useState(false);
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  // 🔥 REUSABLE FETCH POSTS FUNCTION
  const fetchPosts = async () => {
    try {
      setLoading(true);
      const res = await API.get("/api/data");

      const formattedPosts: Post[] = res.data.map((p: any) => ({
        id: p._id,
        title: p.title,
        content: p.description,
        topic: p.topic || "general",
        upvotes: p.upvotes || 0,
        author: "Anonymous",
        avatar: `https://api.dicebear.com/7.x/bottts/svg?seed=${p._id}`,
        comments: [],
        timestamp: new Date(p.createdAt).toLocaleString(),
      }));

      setPosts(formattedPosts);
    } catch (error) {
      console.error("Failed to fetch posts:", error);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Initial load
  useEffect(() => {
    fetchPosts();
  }, []);

  // 🔹 Responsive check
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handleUpdatePost = (updatedPost: Post) => {
    setPosts((prev) =>
      prev.map((p) => (p.id === updatedPost.id ? updatedPost : p))
    );
  };

  const renderContent = () => {
    if (loading) {
      return (
        <div className="flex justify-center py-20">
          <div className="w-8 h-8 border-2 border-jade-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      );
    }

    switch (currentSection) {
      case "home":
        return (
          <HomeView
            posts={posts}
            onUpdatePost={handleUpdatePost}
            onPostPrompt={() => setCurrentSection("create")}
            onNavigate={setCurrentSection}
          />
        );

      case "funs":
        return <FunsView posts={posts} onUpdatePost={handleUpdatePost} />;

      case "study":
        return <StudyView />;

      case "alerts":
        return <AlertsView />;

      case "profile":
        return <ProfileView posts={posts} onUpdatePost={handleUpdatePost} />;

      case "create":
        return (
          <CreatePostView
            onBack={() => {
              fetchPosts(); // 🔥 AUTO REFRESH
              setCurrentSection("home");
            }}
          />
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background text-off-white flex flex-col lg:flex-row">
      {!isMobile && (
        <div className="w-72 fixed h-screen left-0 top-0 border-r border-jade-900/10 z-50">
          <Sidebar
            activeSection={currentSection}
            onNavigate={setCurrentSection}
          />
        </div>
      )}

      <main
        className={`flex-1 overflow-y-auto pb-24 lg:pb-0 ${
          !isMobile ? "lg:ml-72 lg:mr-[320px]" : ""
        }`}
      >
        <div className="max-w-2xl mx-auto w-full px-4 lg:px-6 py-6 lg:py-10">
          {renderContent()}
        </div>
      </main>

      {!isMobile &&
        currentSection !== "create" &&
        currentSection !== "profile" && (
          <div className="w-[320px] fixed h-screen right-0 top-0 border-l border-jade-900/10 p-6 z-40 overflow-y-auto">
            <TrendingSidebar />
          </div>
        )}

      {isMobile && (
        <BottomNav
          activeSection={currentSection}
          onNavigate={setCurrentSection}
        />
      )}
    </div>
  );
};

export default App;
