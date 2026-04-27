import { Suspense } from "react";
import Ninjalist from "./NinjaList";
import Loading from "../loading";

export default function Ninjas() {
    return(
        <div>
            <Suspense fallback={<Loading />}>
                <Ninjalist />
            </Suspense>
        </div>
    )
}

