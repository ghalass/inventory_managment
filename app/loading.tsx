// export default function Loading() {
//   return (
//     <div className="h-screen flex items-center justify-center">
//       <div className="h-10 w-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
//     </div>
//   );
// }

import { Loader, Loader2, LoaderCircle, LoaderPinwheel } from "lucide-react";

export default function Spinner() {
  return (
    <div className="h-screen flex items-center justify-center">
      <Loader className="h-10 w-10 animate-spin text-blue-500" />
    </div>
  );
}
