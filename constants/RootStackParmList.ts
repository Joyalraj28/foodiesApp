type HomeScreenParms = {};

type ProfileScreenParms = {
  title: string;
  email: string;
  password: string;
};

type FoodListScreenParms = {
  categoryName: string;
};

type CartScreenParms = {};

type LoginScreenParms = {};

type SignupScreenParms = {};

// Tab Navigator Params
export type TabParamList = {
  HomeTab: {};
  Cart: CartScreenParms;
  Profile: ProfileScreenParms;
};

export type RootStackParmList = {
  Signup: SignupScreenParms;
  Login: LoginScreenParms;
  MainTabs: {};
  ForgotPassword: {};
  Home: HomeScreenParms;
  FoodList: FoodListScreenParms;
  Checkout: { total: number };
  OrderHistory: {};
  OrderSuccess: {};
  About: {};
  LegalContent: { type: "about" | "help" };
  Settings: {};
};
