import 'server-only'

import { fetchUnreadInboundMessagesCount } from "./repository";

export async function getUnreadInboundMessagesCount() {
    return await fetchUnreadInboundMessagesCount();
}
