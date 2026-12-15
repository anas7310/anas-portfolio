import { createContext, useContext } from "react";

export const ProfileCardContext = createContext({ open: () => {} });

/** `const { open } = useProfileCard()`: pass the triggering element's event so focus returns to it on close. */
export const useProfileCard = () => useContext(ProfileCardContext);
