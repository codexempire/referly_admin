import Vue3Toasity, { type ToastContainerOptions } from "vue3-toastify";
import "vue3-toastify/dist/index.css";
import { toast, type ToastOptions } from "vue3-toastify";

export interface Toastify {
  success(message: string): void;
  errro(message: string): void;
}

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.use(Vue3Toasity) as ToastContainerOptions;
  return {
    provide: {
      toastify: {
        success: (msg: string) => {
          toast(msg, {
            autoClose: 5000,
            position: toast.POSITION.TOP_RIGHT,
            toastClassName: "success-toast",
          } as ToastOptions);
        },
        warning: (msg: string) => {
          toast(msg, {
            autoClose: 5000,
            position: toast.POSITION.TOP_RIGHT,
            toastClassName: "bg-yellow-50 text-yellow-700",
          } as ToastOptions);
        },
        error: (msg: string) => {
          toast(msg, {
            autoClose: 5000,
            position: toast.POSITION.TOP_RIGHT,
            toastClassName: "error-toast",
          } as ToastOptions);
        },
      },
    },
  };
});

// declare module "#app" {
//   interface NuxtApp {
//     $toastify: {
//       success: (msg: string) => void;
//       error: (msg: string) => void;
//     };
//   }
// }

// declare module "vue" {
//   interface ComponentCustomProperties {
//     $toastify: {
//       success: (msg: string) => void;
//       error: (msg: string) => void;
//     };
//   }
// }
