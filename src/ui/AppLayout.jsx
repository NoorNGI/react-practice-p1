import Header from './Header';
import Loader from './Loader';

function AppLayout({ children, isLoading, onLogoClick, onSearchSubmit, onUsernameClick }) {
  return (
    <div className="grid h-screen grid-rows-[auto_1fr_auto]">
      {isLoading && <Loader />}

      <Header 
        onLogoClick={onLogoClick}
        onSearchSubmit={onSearchSubmit}
        onUsernameClick={onUsernameClick}
      />

      <div className="overflow-scroll">
        <main className="mx-auto max-w-3xl">
          {children}
        </main>
      </div>

      <div className="flex items-center justify-between bg-stone-800 px-4 py-4 text-sm uppercase text-stone-200 sm:px-6 md:text-base">
        <p className="space-x-4 font-semibold text-stone-300 sm:space-x-6">
          <span>23 pizzas</span>
          <span>$23.45</span>
        </p>
        <button>Open cart &rarr;</button>
      </div>
    </div>
  );
}

export default AppLayout;
