import * as React from "react";

const subscribe = () => () => {};

/**
 * `false` no servidor e na hidratação, `true` logo depois. Portais em
 * `document.body` precisam esperar por isso: renderizá-los já na hidratação
 * diverge do HTML do servidor.
 */
export function useMounted(): boolean {
  return React.useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
