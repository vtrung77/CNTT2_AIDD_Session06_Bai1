import {useEffect, useState} from 'react';

export async function request(url, options) {
  const response = await fetch(url, options);
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || 'Không thể hoàn tất yêu cầu');
  return result;
}

export function useList(url) {
  const [list, setList] = useState({items: null, error: ''});
  useEffect(() => {
    const controller = new AbortController();
    request(url, {signal: controller.signal}).then(items => {
      if (!controller.signal.aborted) setList({items, error: ''});
    }).catch(() => {
      if (!controller.signal.aborted) setList({items: null, error: 'Không thể tải dữ liệu.'});
    });
    return () => controller.abort();
  }, [url]);
  return list;
}
