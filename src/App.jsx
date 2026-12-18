import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./contexto/AuthContexto";
import MenuFlotante from "./components/MenuFlotante";
import AvisoMaya from "./components/AvisoMaya";
import { menus } from "./data/menus";

// Cada página se descarga solo cuando se visita.
const Home = lazy(() => import("./pages/Home"));
const Login = lazy(() => import("./pages/Login"));
const Progreso = lazy(() => import("./pages/Progreso"));
const PaginaMenu = lazy(() => import("./components/PaginaMenu"));
const ClasificaBasura = lazy(() => import("./pages/ClasificaBasura"));
const SalvaElCenote = lazy(() => import("./pages/SalvaElCenote"));
const MemoramaCenote = lazy(() => import("./pages/MemoramaCenote"));
const MapaSelva = lazy(() => import("./pages/MapaSelva"));
const TriviaArbol = lazy(() => import("./pages/TriviaArbol"));
const AdivinaPlanta = lazy(() => import("./pages/AdivinaPlanta"));
const ConstruyeMilpa = lazy(() => import("./pages/ConstruyeMilpa"));
const AprenderPalabras = lazy(() => import("./pages/AprenderPalabras"));
const TriviaMaya = lazy(() => import("./pages/TriviaMaya"));
const ExploraPlantas = lazy(() => import("./pages/ExploraPlantas"));
const IdentificaPlanta = lazy(() => import("./pages/IdentificaPlanta"));

const rutas = [
  ["/", <Home />],
  ["/progreso", <Progreso />],
  ["/medio-ambiente", <PaginaMenu menu={menus.ambiente} />],
  ["/lengua-maya", <PaginaMenu menu={menus.lengua} />],
  ["/saberes", <PaginaMenu menu={menus.saberes} />],
  ["/game/reciclaje", <ClasificaBasura />],
  ["/game/cenote", <PaginaMenu menu={menus.cenote} />],
  ["/game/cenote/arrastra", <SalvaElCenote />],
  ["/game/cenote/memorama", <MemoramaCenote />],
  ["/game/arbol", <PaginaMenu menu={menus.arbol} />],
  ["/game/arbol/mapa", <MapaSelva />],
  ["/game/arbol/trivia", <TriviaArbol />],
  ["/game/milpa", <PaginaMenu menu={menus.milpa} />],
  ["/game/milpa/adivina", <AdivinaPlanta />],
  ["/game/milpa/construye", <ConstruyeMilpa />],
  ["/lengua-maya/palabras", <AprenderPalabras />],
  ["/lengua-maya/trivia", <TriviaMaya />],
  ["/saberes/plantas", <PaginaMenu menu={menus.plantas} />],
  ["/saberes/plantas/explora", <ExploraPlantas />],
  ["/saberes/plantas/identifica", <IdentificaPlanta />],
];

function RutaProtegida({ children }) {
  const { usuario } = useAuth();
  return usuario ? children : <Navigate to="/login" replace />;
}

function Cargando() {
  return <p className="min-h-screen grid place-items-center text-xl text-[#2C5F4D]">Cargando…</p>;
}

function App() {
  const { usuario } = useAuth();

  return (
    <BrowserRouter>
      <AvisoMaya />
      <Suspense fallback={<Cargando />}>
        <Routes>
          <Route path="/login" element={<Login />} />
          {rutas.map(([ruta, pagina]) => (
            <Route key={ruta} path={ruta} element={<RutaProtegida>{pagina}</RutaProtegida>} />
          ))}
        </Routes>
      </Suspense>
      {usuario && <MenuFlotante />}
    </BrowserRouter>
  );
}

export default App;
