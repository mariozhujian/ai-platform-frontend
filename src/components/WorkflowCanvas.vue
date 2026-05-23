<script setup lang="ts">
import { Background } from "@vue-flow/background";
import { Controls } from "@vue-flow/controls";
import "@vue-flow/controls/dist/style.css";
import { VueFlow } from "@vue-flow/core";
import { workflowEdges, workflowNodes } from "../data";
</script>

<template>
  <div class="flow-shell">
    <VueFlow :nodes="workflowNodes" :edges="workflowEdges" fit-view-on-init>
      <Background pattern-color="#c8d2df" :gap="18" />
      <Controls />
    </VueFlow>
  </div>
</template>
