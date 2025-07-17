<script lang="ts">
  import { getContext } from "svelte"
  import type { HTMLInputAttributes } from "svelte/elements"
  import type { FormContext } from "../types"

  interface Props extends HTMLInputAttributes {
    name: string
    type?: string
    placeholder?: string
  }

  let { name, type = "text", placeholder }: Props = $props()

  console.log("FormInput: Starting initialization")
  const formContext = getContext<FormContext>("form")
  console.log("FormInput: Context received:", $inspect(formContext))

  if (!formContext) {
    console.error("FormInput: No form context found!")
  }
</script>

<input
  {name}
  {type}
  {placeholder}
/>
