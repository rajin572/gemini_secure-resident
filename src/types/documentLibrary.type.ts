import { IAuthApiResponse } from "./Auth.type";
import { IPaginatedData } from "./profile.type";

export interface IDocumentLibraryItem {
  id: number;
  community_id: number;
  document_title: string;
  attachment: string;
  created_at: string;
  updated_at: string;
}

export interface IGetDocumentLibraryListArgs {
  community_id: number;
  page?: number;
  per_page?: number;
}

export type IGetDocumentLibraryListResponse = IAuthApiResponse<
  IPaginatedData<IDocumentLibraryItem>
>;

export type IGetDocumentLibraryDetailsResponse =
  IAuthApiResponse<IDocumentLibraryItem>;
