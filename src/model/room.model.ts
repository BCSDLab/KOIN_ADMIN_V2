import { ListPagination } from './common.model';

export interface RoomResponse {
  address: string | null;
  charter_fee: string;
  deposit: string;
  description: string;
  floor: number;
  id: number;
  image_urls: string[];
  is_monthly_available: boolean;
  is_charter_available: boolean;
  latitude: number | null;
  longitude: number | null;
  management_fee: string;
  monthly_fee: string;
  name: string;
  opt_air_conditioner: boolean;
  opt_bed: boolean;
  opt_bidet: boolean;
  opt_closet: boolean;
  opt_desk: boolean;
  opt_electronic_door_locks: boolean;
  opt_elevator: boolean;
  opt_gas_range: boolean;
  opt_induction: boolean;
  opt_microwave: boolean;
  opt_refrigerator: boolean;
  opt_shoe_closet: boolean;
  opt_tv: boolean;
  opt_veranda: boolean;
  opt_washer: boolean;
  opt_water_purifier: boolean;
  phone: string | null;
  room_type: string | null;
  size: number | null;
  is_deleted: boolean;
}

export interface RoomFormValues {
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  is_monthly_available: boolean;
  is_charter_available: boolean;
  room_type?: string | null;
  size?: number | null;
  phone?: string | null;
  image_urls?: string[];
}

export interface RoomTableHead {
  id: number;
  name: string;
  room_type: string | null;
  monthly_fee: string | null;
  charter_fee: string | null;
  is_deleted: boolean;
  address: string | null;
  phone: string | null;
  updated_at: string;
}

export interface RoomsResponse extends ListPagination {
  lands: RoomTableHead[];
}

export interface FileList {
  uid: string;
  name: string;
  status: string;
  url: string;
}

export interface RoomParams {
  page: number,
  is_deleted: boolean,
}

export interface TransformedRoomsResponse {
  roomList: RoomTableHead[];
  totalPage: number;
}
