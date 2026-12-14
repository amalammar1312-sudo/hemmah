import { useEffect, useState } from 'react';

export default function useFetch(fetcher) {
  const [state, setState] = useState({ data: [], loading: true, error: null });

  useEffect(() => {
    let active = true;
    fetcher()
      .then((data) => active && setState({ data, loading: false, error: null }))
      .catch((error) => active && setState({ data: [], loading: false, error: error.message }));
    return () => { active = false; };
  }, [fetcher]);

  return state;
}
