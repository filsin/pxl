import { createFileRoute, Link } from '@tanstack/react-router';
import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { baseOptions } from '@/lib/layout.shared';

export const Route = createFileRoute('/')({
  component: Home,
});

function Home() {
  return (
    <HomeLayout {...baseOptions()}>
      <div className="flex flex-col items-center justify-center text-center flex-1">
        <h1 className="font-medium text-xl mb-4">Fumadocs on Tanstack Start.</h1>
        <Link
          to="/docs/$"
          params={{
            _splat: '',
          }}
          className="mx-auto rounded-lg bg-teal-900 px-3 py-2 text-sm font-medium text-white dark:bg-white dark:text-[#171717]"
        >
          Open Docs
        </Link>
      </div>
    </HomeLayout>
  );
}
