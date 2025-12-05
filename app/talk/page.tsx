'use client';

import { useSearchParams, usePathname } from 'next/navigation';
import { useEffect, useState, Suspense } from 'react';
import HeygenWidget from '@/components/HeygenWidget';

// Cleanup function to ensure widget is removed when navigating away
const cleanupWidget = () => {
  const widget = document.getElementById('heygen-streaming-embed');
  if (widget) {
    widget.remove();
  }
};

const avatarScripts = {
  sara: `!function(window){const host="https://labs.heygen.com",url=host+"/guest/streaming-embed?share=eyJxdWFsaXR5IjoiaGlnaCIsImF2YXRhck5hbWUiOiJBbGVzc2FuZHJhX0JsYWNrX1N1aXRfcHVi%0D%0AbGljIiwicHJldmlld0ltZyI6Imh0dHBzOi8vZmlsZXMyLmhleWdlbi5haS9hdmF0YXIvdjMvZWYz%0D%0AODkzY2YwYmY4NDQxMTg1MWQxZjM2MGEzNjQ2MmVfNTUzMTAvcHJldmlld190YXJnZXQud2VicCIs%0D%0AIm5lZWRSZW1vdmVCYWNrZ3JvdW5kIjp0cnVlLCJrbm93bGVkZ2VCYXNlSWQiOiI0MzEyNTQ0OTVh%0D%0AM2E0Y2I4OWE4OGYyMjg2MjlhMGNjZiIsInVzZXJuYW1lIjoiODY2ZWFkMzczMzcxNDYzYjk2MzNi%0D%0AMTAzYjcwYjgwMzQifQ%3D%3D&inIFrame=1",clientWidth=document.body.clientWidth,wrapDiv=document.createElement("div");wrapDiv.id="heygen-streaming-embed";const container=document.createElement("div");container.id="heygen-streaming-container";const stylesheet=document.createElement("style");stylesheet.innerHTML=\`\n  #heygen-streaming-embed {\n    z-index: 9999;\n    position: fixed;\n    left: 40px;\n    bottom: 40px;\n    width: 200px;\n    height: 200px;\n    border-radius: 50%;\n    border: 2px solid #fff;\n    box-shadow: 0px 8px 24px 0px rgba(0, 0, 0, 0.12);\n    transition: all linear 0.1s;\n    overflow: hidden;\n\n    opacity: 0;\n    visibility: hidden;\n  }\n  #heygen-streaming-embed.show {\n    opacity: 1;\n    visibility: visible;\n  }\n  #heygen-streaming-embed.expand {\n    \${clientWidth<540?"height: 266px; width: 96%; left: 50%; transform: translateX(-50%);":"height: 366px; width: calc(366px * 16 / 9);"}\n    border: 0;\n    border-radius: 8px;\n  }\n  #heygen-streaming-container {\n    width: 100%;\n    height: 100%;\n  }\n  #heygen-streaming-container iframe {\n    width: 100%;\n    height: 100%;\n    border: 0;\n  }\n  \`;const iframe=document.createElement("iframe");iframe.allowFullscreen=!1,iframe.title="Streaming Embed",iframe.role="dialog",iframe.allow="microphone",iframe.src=url;let visible=!1,initial=!1;window.addEventListener("message",(e=>{e.origin===host&&e.data&&e.data.type&&"streaming-embed"===e.data.type&&("init"===e.data.action?(initial=!0,wrapDiv.classList.toggle("show",initial)):"show"===e.data.action?(visible=!0,wrapDiv.classList.toggle("expand",visible)):"hide"===e.data.action&&(visible=!1,wrapDiv.classList.toggle("expand",visible)))})),container.appendChild(iframe),wrapDiv.appendChild(stylesheet),wrapDiv.appendChild(container),document.body.appendChild(wrapDiv)}(globalThis);`,
  naina: `!function(window){const host="https://labs.heygen.com",url=host+"/guest/streaming-embed?share=eyJxdWFsaXR5IjoiaGlnaCIsImF2YXRhck5hbWUiOiJNYXJpYW5uZV9DYXN1YWxMb29rX3B1Ymxp%0D%0AYyIsInByZXZpZXdJbWciOiJodHRwczovL2ZpbGVzMi5oZXlnZW4uYWkvYXZhdGFyL3YzLzA2ZmJj%0D%0ANTE5MDkyMzRkMDk5NmUwYTA1OTkxMTlhZDM0XzU1ODgwL3ByZXZpZXdfdGFyZ2V0LndlYnAiLCJu%0D%0AZWVkUmVtb3ZlQmFja2dyb3VuZCI6ZmFsc2UsImtub3dsZWRnZUJhc2VJZCI6IjFhNWE0NDllMWU0%0D%0AMjRjNzI4YWE5OTI2M2JmMTgzZDM0IiwidXNlcm5hbWUiOiI4NjZlYWQzNzMzNzE0NjNiOTYzM2Ix%0D%0AMDNiNzBiODAzNCJ9&inIFrame=1",clientWidth=document.body.clientWidth,wrapDiv=document.createElement("div");wrapDiv.id="heygen-streaming-embed";const container=document.createElement("div");container.id="heygen-streaming-container";const stylesheet=document.createElement("style");stylesheet.innerHTML=\`\n  #heygen-streaming-embed {\n    z-index: 9999;\n    position: fixed;\n    left: 40px;\n    bottom: 40px;\n    width: 200px;\n    height: 200px;\n    border-radius: 50%;\n    border: 2px solid #fff;\n    box-shadow: 0px 8px 24px 0px rgba(0, 0, 0, 0.12);\n    transition: all linear 0.1s;\n    overflow: hidden;\n\n    opacity: 0;\n    visibility: hidden;\n  }\n  #heygen-streaming-embed.show {\n    opacity: 1;\n    visibility: visible;\n  }\n  #heygen-streaming-embed.expand {\n    \${clientWidth<540?"height: 266px; width: 96%; left: 50%; transform: translateX(-50%);":"height: 366px; width: calc(366px * 16 / 9);"}\n    border: 0;\n    border-radius: 8px;\n  }\n  #heygen-streaming-container {\n    width: 100%;\n    height: 100%;\n  }\n  #heygen-streaming-container iframe {\n    width: 100%;\n    height: 100%;\n    border: 0;\n  }\n  \`;const iframe=document.createElement("iframe");iframe.allowFullscreen=!1,iframe.title="Streaming Embed",iframe.role="dialog",iframe.allow="microphone",iframe.src=url;let visible=!1,initial=!1;window.addEventListener("message",(e=>{e.origin===host&&e.data&&e.data.type&&"streaming-embed"===e.data.type&&("init"===e.data.action?(initial=!0,wrapDiv.classList.toggle("show",initial)):"show"===e.data.action?(visible=!0,wrapDiv.classList.toggle("expand",visible)):"hide"===e.data.action&&(visible=!1,wrapDiv.classList.toggle("expand",visible)))})),container.appendChild(iframe),wrapDiv.appendChild(stylesheet),wrapDiv.appendChild(container),document.body.appendChild(wrapDiv)}(globalThis);`,
};

const avatarNames: Record<string, string> = {
  sara: 'Sara',
  naina: 'Naina',
};

function TalkContent() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const avatarId = searchParams.get('avatar') || 'sara';
  const [selectedAvatar, setSelectedAvatar] = useState<string>(avatarId);
  const script = avatarScripts[selectedAvatar as keyof typeof avatarScripts] || avatarScripts.sara;
  const avatarName = avatarNames[selectedAvatar] || 'Sara';

  useEffect(() => {
    const newAvatarId = searchParams.get('avatar') || 'sara';
    setSelectedAvatar(newAvatarId);
  }, [searchParams]);

  // Cleanup widget when navigating away from /talk page
  useEffect(() => {
    // Cleanup immediately if we're not on /talk page
    if (pathname !== '/talk') {
      cleanupWidget();
    }
    
    return () => {
      // Always cleanup on unmount
      cleanupWidget();
    };
  }, [pathname]);

  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* Background with romantic gradient */}
      <div 
        className="fixed inset-0 bg-cover bg-center"
        style={{ 
          backgroundImage: 'url(https://images.pexels.com/photos/5378979/pexels-photo-5378979.jpeg)'
        }}
      />
      <div className="fixed inset-0 bg-gradient-to-b from-black/70 via-purple-900/40 to-black/70" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(123,47,247,0.15),transparent_60%)]" />

      {/* HeyGen Widget - Fullscreen by default */}
      <HeygenWidget script={script} avatarName={avatarName} />
    </main>
  );
}

export default function TalkPage() {
  return (
    <Suspense fallback={
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-neon text-2xl">Loading...</div>
      </main>
    }>
      <TalkContent />
    </Suspense>
  );
}

