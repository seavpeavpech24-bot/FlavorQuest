'use client';

import { useSearchParams, usePathname, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';

export default function CategoryFilter({ categories }: { categories: string[] }) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();
  const currentCategory = searchParams.get('category') || 'All';

  const handleCategoryChange = (category: string) => {
    const params = new URLSearchParams(searchParams);
    if (category && category !== 'All') {
      params.set('category', category);
    } else {
      params.delete('category');
    }
    replace(`${pathname}?${params.toString()}`);
  };

  return (
    <ScrollArea className="w-full whitespace-nowrap">
        <div className="flex w-max space-x-2 mx-auto pb-4">
            {categories.map((category) => (
            <Button
                key={category}
                variant={currentCategory === category ? 'default' : 'outline'}
                className={cn(
                  "rounded-full transition-colors",
                  currentCategory === category && 'bg-primary text-primary-foreground hover:bg-primary/90'
                )}
                onClick={() => handleCategoryChange(category)}
            >
                {category}
            </Button>
            ))}
        </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  );
}
