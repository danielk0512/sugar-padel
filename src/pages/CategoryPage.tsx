import { useParams, Navigate } from 'react-router-dom';
import Shop from './Shop';
import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

const validCategories = ['padelbat', 'padelsko', 'tilbehoer'];

export default function CategoryPage() {
  const { category } = useParams<{ category: string }>();
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    if (category && validCategories.includes(category)) {
      setSearchParams({ category }, { replace: true });
    }
  }, [category, setSearchParams]);

  if (!category || !validCategories.includes(category)) {
    return <Navigate to="/shop" replace />;
  }

  return <Shop />;
}
