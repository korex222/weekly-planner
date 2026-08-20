import { Routes, Route } from "react-router-dom";
import Layout from "./component/Layout";
import NewPlanStep1 from "./component/Newplanstep1";
import NewPlanStep2 from "./component/NewPlanStep2";
import NewPlanStep3 from "./component/NewPlanStep3";
import Placeholder from "./component/Placeholder";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Placeholder title="Home" />} />
        <Route path="/new-plan" element={<NewPlanStep1 />} />
        <Route path="/new-plan/days" element={<NewPlanStep2 />} />
        <Route path="/new-plan/review" element={<NewPlanStep3 />} />
        <Route path="/plans" element={<Placeholder title="Plans" />} />
        <Route path="/profile" element={<Placeholder title="Profile" />} />
      </Route>
    </Routes>
  );
}
