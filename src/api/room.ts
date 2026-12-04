import type {
  RoomFormValues, RoomParams, RoomResponse, RoomsResponse,
} from 'model/room.model';
import emptyToNull from 'utils/ts/emptyToNull';
import accessClient from './index';

export const getRoomList = async (params: RoomParams):
Promise<RoomsResponse> => {
  const res = await accessClient.get<RoomsResponse>('admin/lands', { params });
  return res.data;
};

export const getRoom = async (id: number): Promise<RoomResponse> => {
  const res = await accessClient.get<RoomResponse>(`admin/lands/${id}`);
  return res.data;
};

const toRoomRequest = (values: RoomFormValues) => emptyToNull({
  name: values.name,
  address: values.address,
  latitude: values.latitude,
  longitude: values.longitude,
  is_monthly_available: values.is_monthly_available,
  is_charter_available: values.is_charter_available,
  room_type: values.room_type ?? null,
  size: values.size ?? null,
  phone: values.phone?.trim() ?? null,
  image_urls: values.image_urls ?? [],
});

export const addRoom = async (values: RoomFormValues): Promise<RoomResponse> => {
  const res = await accessClient.post<RoomResponse>('admin/lands', toRoomRequest(values));
  return res.data;
};

export const updateRoom = async (
  { id, ...values }: RoomFormValues & { id: number },
): Promise<void> => {
  await accessClient.put<void>(`admin/lands/${id}`, toRoomRequest(values));
};

export const deleteRoom = async (
  id: number,
): Promise<{ success: boolean; id: number }> => {
  const res = await accessClient.delete<{ success: boolean; id: number }>(`admin/lands/${id}`);
  return res.data;
};

export const undeleteRoom = async (id: number): Promise<void> => {
  await accessClient.post<void>(`admin/lands/${id}/undelete`);
};
