import { IAuthApiResponse } from "./Auth.type";
import { IPaginatedData } from "./profile.type";

export type TElectionStatus =
  | "upcoming"
  | "nomination"
  | "voting_open"
  | "voting_closed"
  | "complete";

export interface IElectionListItem {
  id: number;
  title: string;
  status: string;
  voting_starts_at: string;
  voting_ends_at: string;
  positions_count: number;
  candidates_count: number;
  has_resident_voted: boolean;
  is_result_published: boolean;
}

export interface IElectionCandidate {
  id: number;
  election_id: number;
  position_id: number;
  resident_id: number;
  name: string;
  lot_info: string | null;
  avatar: string | null;
  manifesto_points: string[] | null;
  bio: string | null;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface IElectionBallotPosition {
  id: number;
  election_id: number;
  title: string;
  description: string | null;
  max_selections: number;
  sort_order: number;
  candidates: IElectionCandidate[];
}

export interface IElectionDetail {
  id: number;
  title: string;
  description: string | null;
  status: string;
  voting_starts_at: string;
  voting_ends_at: string;
  positions_count: number;
  total_required_selections: number;
  is_result_published: boolean;
}

export interface IElectionBallotData {
  has_household_voted: boolean;
  election: IElectionDetail;
  ballot_positions: IElectionBallotPosition[];
  vote_receipt: Record<string, unknown> | null;
}

export interface IElectionResultCandidate {
  rank: number;
  id: number;
  name: string;
  avatar: string | null;
  position_title: string;
  is_elected: boolean;
  votes_count: number;
  vote_percentage: number;
}

export interface IElectionResultPosition {
  position_id: number;
  title: string;
  max_selections: number;
  candidates: IElectionResultCandidate[];
}

export interface IElectionDocument {
  id: number;
  election_id: number;
  title: string;
  file_path: string;
  file_size: string | null;
  created_at: string;
  updated_at: string;
}

export interface IElectionResultsData {
  election: {
    id: number;
    title: string;
    voting_starts_at: string;
    voting_ends_at: string;
    status: string;
  };
  overall_turnout: {
    eligible_households: number;
    ballots_cast: number;
    turnout_percentage: number;
    summary_label: string;
  };
  results_by_position: IElectionResultPosition[];
  election_documents: IElectionDocument[];
}

export interface IGetElectionListArgs {
  page?: number;
  per_page?: number;
}

export interface IElectionMutationArgs {
  params: { id: number };
  body: FormData;
}

export type IGetElectionListResponse = IAuthApiResponse<
  IPaginatedData<IElectionListItem>
>;
export type IGetElectionDetailsResponse = IAuthApiResponse<IElectionBallotData>;
export type IGetElectionResultsResponse = IAuthApiResponse<IElectionResultsData>;
