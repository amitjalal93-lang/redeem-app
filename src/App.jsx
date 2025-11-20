import React, { Suspense, lazy } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { ThemeProvider } from "./providers/ThemeProvider";
import Sidebar from "./components/sidebar/Sidebar";
import Loader from "./components/sidebar/Loader";

// ✅ Lazy imports (हर page को lazy load कर रहे हैं)
const Registerpage = lazy(() => import("./Registerpage"));
const ForgotPassword = lazy(() => import("./components/login/Forgotpassword"));
const Signup = lazy(() => import("./components/login/Signup"));
const Startingpage = lazy(() => import("./Startingpage"));
const Referalpage = lazy(() => import("./pages/Referalpage"));
const Home = lazy(() => import("./pages/Home"));
const Transfer = lazy(() => import("./pages/Transfer"));
const Settingpage = lazy(() => import("./pages/Settingpage"));
const Notificationbar = lazy(() =>
  import("./components/homepage/Notificationbar")
);
const Mypurches = lazy(() => import("./components/homepage/Mypurches"));
const Streak = lazy(() => import("./components/homepage/Streak"));
const Coincenter = lazy(() => import("./components/homepage/Coincenter"));
const Quiz = lazy(() => import("./components/homepage/Quiz"));
const Survey = lazy(() => import("./components/homepage/Survey"));
const LuckyWheel = lazy(() => import("./components/homepage/luckywheel"));
const Games = lazy(() => import("./components/homepage/Games"));
const Playandwin = lazy(() => import("./components/homepage/Playandwin"));
const Taskdone = lazy(() => import("./components/homepage/Taskdone"));
const Accountinfo = lazy(() => import("./components/Accountinfo"));

function AppContent() {
  const location = useLocation();

  const showSidebar = ![
    "/",
    "/register",
    "/login",
    "/forgot",
    "/notification",
    "/mypurches",
    "/streak",
    "/coincenter",
    "/quiz",
    "/survey",
    "/spin",
    "/games",
    "/play",
    "/tasks",
  ].includes(location.pathname);

  return (
    <ThemeProvider>
      {showSidebar && <Sidebar />}

      {/* ✅ Suspense added here to wrap all lazy routes */}
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="/" element={<Startingpage />} />
          <Route path="/register" element={<Registerpage />} />
          <Route path="/login" element={<Signup />} />
          <Route path="/forgot" element={<ForgotPassword />} />
          <Route path="/home" element={<Home />} />
          <Route path="/notification" element={<Notificationbar />} />
          <Route path="/mypurches" element={<Mypurches />} />
          <Route path="/streak" element={<Streak />} />
          <Route path="/coincenter" element={<Coincenter />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/survey" element={<Survey />} />
          <Route path="/spin" element={<LuckyWheel />} />
          <Route path="/games" element={<Games />} />
          <Route path="/play" element={<Playandwin />} />
          <Route path="/tasks" element={<Taskdone />} />
          <Route path="/exchange" element={<Transfer />} />
          <Route path="/refer" element={<Referalpage />} />
          <Route path="/setting" element={<Settingpage />} />
          <Route path="/account" element={<Accountinfo />} />
        </Routes>
      </Suspense>
    </ThemeProvider>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;

// import React, { Suspense, lazy, useState } from "react";

// // Lazy load component (ye About tabhi load hoga jab hum button dabayenge)
// const About = lazy(() => import("./About"));

// export default function App() {
//   const [showAbout, setShowAbout] = useState(false);

//   return (
//     <div style={{ textAlign: "center", marginTop: "50px" }}>
//       <h1>🚀 React Lazy Loading Example</h1>

//       <button
//         onClick={() => setShowAbout(true)}
//         style={{
//           padding: "10px 20px",
//           background: "blue",
//           color: "white",
//           border: "none",
//           borderRadius: "5px",
//           cursor: "pointer",
//           marginTop: "20px",
//         }}
//       >
//         Load About Component
//       </button>

//       <div style={{ marginTop: "30px" }}>
//         <Suspense fallback={<p>⏳ Loading Component...</p>}>
//           {showAbout && <About />}
//         </Suspense>
//       </div>
//     </div>
//   );
// }
