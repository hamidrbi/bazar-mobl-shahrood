import {Action,PageHead} from "@/components/ui";
export default function NotFound(){return <><PageHead title="صفحه پیدا نشد" description="نشانی صفحه ممکن است تغییر کرده باشد."/><div className="wrap section row"><Action href="/">بازگشت به خانه</Action><Action href="/products/" variant="outline">مشاهده محصولات</Action></div></>}
