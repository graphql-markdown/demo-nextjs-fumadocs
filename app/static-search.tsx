'use client';

import { useStaticSearch } from 'fumadocs-core/search/client';
import type { SharedProps } from 'fumadocs-ui/contexts/search';
import {
  SearchDialog,
  SearchDialogClose,
  SearchDialogContent,
  SearchDialogHeader,
  SearchDialogIcon,
  SearchDialogInput,
  SearchDialogList,
  SearchDialogOverlay,
} from 'fumadocs-ui/components/dialog/search';

// Search indexes are exported at build time (`output: 'export'`), hence the basePath.
const SEARCH_INDEX_URL = '/demo-nextjs-fumadocs/api/search';

export default function StaticSearchDialog(props: SharedProps) {
  const search = useStaticSearch({ from: SEARCH_INDEX_URL });
  return (
    <SearchDialog
      search={search.search}
      onSearchChange={search.onSearchChange}
      isLoading={search.isLoading}
      data={search.data}
      error={search.error}
      {...props}
    >
      <SearchDialogOverlay />
      <SearchDialogContent>
        <SearchDialogHeader>
          <SearchDialogIcon />
          <SearchDialogInput />
          <SearchDialogClose />
        </SearchDialogHeader>
        <SearchDialogList />
      </SearchDialogContent>
    </SearchDialog>
  );
}
