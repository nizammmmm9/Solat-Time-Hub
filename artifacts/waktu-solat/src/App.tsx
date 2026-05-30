import { Switch, Route, Router as WouterRouter } from "wouter";
import { WaktuSolat } from "@/pages/WaktuSolat";
import { DoaPage } from "@/pages/DoaPage";

function Router() {
  return (
    <Switch>
      <Route path="/" component={WaktuSolat} />
      <Route path="/doa" component={DoaPage} />
    </Switch>
  );
}

function App() {
  return (
    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <Router />
    </WouterRouter>
  );
}

export default App;
