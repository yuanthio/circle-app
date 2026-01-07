import { useEffect } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { SidebarMenu } from "@/components/sidebarMenu";
import { InputPostHome } from "@/components/InputPostHome";
import { MoveLeft } from "lucide-react";
import { CardProfile } from "@/components/CardProfile";
import { CardSuggested } from "@/components/CardSuggested";

export default function Home() {
  const nav = useNavigate();
  const { user, loading } = useAuth();
  const location = useLocation();
  const isDetailPage = location.pathname.includes("/home/thread/");
  const pageTitles: Record<string, string> = {
    "/home": "Home",
    "/home/search": "Search",
    "/home/follows": "Follows",
    "/home/profile": "Profile",
  };

  let pageTitle = pageTitles[location.pathname] || "Home";
  if (isDetailPage) {
    pageTitle = "Status";
  }

  useEffect(() => {
    if (!loading && !user) {
      nav("/login");
    }
  }, [loading, user]);

  if (loading) return <div className="text-white">Loading...</div>;

  return (
    <div className="flex w-full h-screen bg-zinc-900">
      <div style={{ flex: 0.8 }}>
        <SidebarMenu />
      </div>

      <div className="flex-2 flex flex-col border-l border-r border-zinc-700">
        <div className="p-4 border-b border-zinc-600 flex items-center gap-3">
          {isDetailPage && (
            <button onClick={() => nav(-1)}>
              <MoveLeft className="text-white cursor-pointer" />
            </button>
          )}

          <h1 className="text-2xl text-white font-semibold">{pageTitle}</h1>
        </div>

        {!isDetailPage && location.pathname === "/home" && (
          <div className="p-4 border-b border-zinc-600">
            <InputPostHome />
          </div>
        )}

        <div className="flex-1 overflow-y-scroll scrollbar-hide">
          <Outlet />
        </div>
      </div>

      <div className="flex-1 overflow-y-scroll scrollbar-hide">
        {location.pathname !== "/home/profile" && <CardProfile />}
        <CardSuggested />
      </div>
    </div>
  );
}
