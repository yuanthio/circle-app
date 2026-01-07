import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import { AuthProvider } from "./context/AuthProvider";
import { ThreadsProvider } from "./context/ThreadsProvider";
import { Threads } from "./components/Threads";
import ThreadDetail from "./pages/ThreadDetail";
import { RepliesProvider } from "./context/RepliesProvider";
import { ProfileProvider } from "./context/ProfileProvider";
import Search from "./pages/Search";
import Follows from "./pages/Follows";
import Profile from "./pages/Profile";
import FollowProvider from "./context/FollowProvider";
import { SearchProvider } from "./context/SearchProvider";

function App() {
  return (
    <AuthProvider>
      <ProfileProvider>
        <ThreadsProvider>
          <RepliesProvider>
            <FollowProvider>
              <SearchProvider>
                <BrowserRouter>
                  <Routes>
                    <Route path="/home" element={<Home />}>
                      <Route index element={<Threads />} />
                      <Route path="search" element={<Search />} />
                      <Route path="follows" element={<Follows />} />
                      <Route path="profile" element={<Profile />} />
                      <Route path="thread/:id" element={<ThreadDetail />} />
                    </Route>
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                  </Routes>
                </BrowserRouter>
              </SearchProvider>
            </FollowProvider>
          </RepliesProvider>
        </ThreadsProvider>
      </ProfileProvider>
    </AuthProvider>
  );
}

export default App;
