export type BaseReponse<Data> = {
  status: string;
  message: string;
  data: Data;
};
