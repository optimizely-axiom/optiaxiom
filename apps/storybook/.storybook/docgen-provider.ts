import type { DocgenWorkerModule } from "storybook/internal/types";

import { getDocs } from "@optiaxiom/shared";

type Prop = ReturnType<typeof getDocs>[number]["props"][number];

// Storybook's docgen server lists every prop declared in a component's own
// types: all sprinkles and @internal props too, but not props inherited from
// @types/react such as `children`. Controls shows the argTypes, so limit them
// to the props docs.json documents; Box keeps its sprinkles.
export const createDocgenProvider: DocgenWorkerModule["createDocgenProvider"] =
  () => {
    const docs = new Map(
      getDocs().map((doc) => [
        doc.displayName.replace("@optiaxiom/react/", ""),
        doc.props.filter(
          (prop) => doc.displayName.endsWith("/Box") || !prop.sprinkle,
        ),
      ]),
    );
    const filter = <
      T extends { argTypes?: Record<string, unknown>; name: string },
    >(
      component: T,
    ): T => {
      const props = docs.get(component.name);
      // No argTypes: a `basic` payload, which carries no props, or an error.
      return props && component.argTypes
        ? {
            ...component,
            argTypes: Object.fromEntries(
              props.map((prop) => [
                prop.name,
                component.argTypes?.[prop.name] ?? toArgType(prop),
              ]),
            ),
          }
        : component;
    };

    return (next) => async (inputs) =>
      (await next(inputs)).map((result) => {
        if (result.status === "rejected" || !result.value) {
          return result;
        }
        const payload = result.value;
        return {
          ...result,
          value: {
            ...filter(payload),
            ...(payload.subcomponents && {
              subcomponents: Object.fromEntries(
                Object.entries(payload.subcomponents).map(([key, sub]) => [
                  key,
                  filter(sub),
                ]),
              ),
            }),
          },
        };
      });
  };

/**
 * The argType the docgen server writes for a prop it types as `other`.
 */
function toArgType({ defaultValue, description, name, required, type }: Prop) {
  const summary = type.raw || type.name;
  return {
    description,
    name,
    table: {
      ...(defaultValue && { defaultValue: { summary: defaultValue.value } }),
      type: { summary },
    },
    type: { name: "other", required: !!required, value: summary },
  };
}
