export interface Message {
  senderId: string;
  message: string;
}

export interface SendMessagePayload {
  senderId: string;
  receiverId: string;
  message: string;
}