import { Switch, Route, Router as WouterRouter } from "wouter";
import { WaktuSolat } from "@/pages/WaktuSolat";
import { DoaPage } from "@/pages/DoaPage";
import { SahabatPage } from "@/pages/SahabatPage";
import { QiblaPage } from "@/pages/QiblaPage";
import { TrackerPage } from "@/pages/TrackerPage";
import { AmalanPage } from "@/pages/AmalanPage";
import { MathuratiPage } from "@/pages/MathuratiPage";

function Router() {
  return (
    <Switch>
      <Route path="/" component={WaktuSolat} />
      <Route path="/doa" component={DoaPage} />
      <Route path="/sahabat" component={SahabatPage} />
      <Route path="/kiblat" component={QiblaPage} />
      <Route path="/rekod" component={TrackerPage} />
      <Route path="/amalan" component={AmalanPage} />
      <Route path="/mathurat" component={MathuratiPage} />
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
