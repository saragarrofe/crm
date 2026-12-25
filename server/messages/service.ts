import 'server-only'

import { fetchUnreadInboundMessagesCount } from "./fetchers";

export async function getUnreadInboundMessagesCount() {
    return await fetchUnreadInboundMessagesCount();
}