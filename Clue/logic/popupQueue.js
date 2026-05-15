//stores what popup should open and doesn't open it imemdiately if another popup is showing
import { isAnyBlockingPopupOpen } from "../data/uiState.js";

let queuedPopupAction = null;

export function queuePopup(actionFn) {
    queuedPopupAction = actionFn;
}

export function tryShowQueuedPopup() {
    if (!queuedPopupAction) return;

    if (!isAnyBlockingPopupOpen()) {
        const fn = queuedPopupAction;
        queuedPopupAction = null;
        fn();
    }
} 

//queues the popup if busy, releases it later
export function requestBlockingPopup(openFn) {
    if (isAnyBlockingPopupOpen()) {
        queuedPopup = openFn;
    } else {
        openFn();
    }
}

export function releaseQueuedPopupIfAny() {
    if (!queuedPopup) return;
    if (isAnyBlockingPopupOpen()) return;

    const fn = queuedPopup;
    queuedPopup = null;
    fn();
}
