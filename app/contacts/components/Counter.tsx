import { getUnreadInboundMessagesCount } from "@/server/messages/service";


export default async function Counter() {

    const count = await getUnreadInboundMessagesCount();
  
    if (count === 0) {
        return (
            <div>
                <h1>No unread messages</h1>
            </div>
        );
    }

    return (
        <div>
            <h1>Unread Messages: {count}</h1>
        </div>
    );
}