<script lang="ts">
  import { setContext } from "svelte"
  import type { FormContext } from "../types"

  interface Props {
    children?: any
  }

  let { children }: Props = $props()

  console.log("FormWrapper: Starting initialization")

  const formContext: FormContext = $state({
    submitMessage: "",
    setSubmitMessage: (message: string) => {
      formContext.submitMessage = message
    },
  })

  console.log("FormWrapper: Setting context")
  setContext("form", formContext)
  console.log("FormWrapper: Context set complete")
</script>

<form>
  {@render children?.()}
</form>
