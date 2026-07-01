import { useEffect, useState } from 'react';
import { supabase, type PageSection } from './supabase';

export function usePageSection(page: string, section: string) {
  const [data, setData] = useState<PageSection | null>(null);
  useEffect(() => {
    supabase
      .from('page_sections')
      .select('*')
      .eq('page', page)
      .eq('section', section)
      .maybeSingle()
      .then(({ data: row }) => { if (row) setData(row); });
  }, [page, section]);
  return data;
}
