// Each span is a depth layer: far, mid, near, front. index.astro sets the shade of each.
export const cameraArt = String.raw`
                             <span class="far">.-.            /\</span>
                 <span class="far">v     v    (   )          /  \</span>
                    <span class="far">v        '-'          /    \</span>
                                         <span class="far">/      \       /\</span>
                                        <span class="far">/        \     /  \</span>
   <span class="front">_                              </span><span class="mid">/\   </span><span class="far">/          \   /    \</span>
 <span class="front">_(_)_    _  _          </span><span class="far">/\       </span><span class="mid">/  \ </span><span class="far">/            </span><span class="mid">/\</span><span class="far">/</span>
  <span class="front">/|\____|_|\_|=       </span><span class="far">/  \     </span><span class="mid">/    \            /  \</span>
  <span class="front">\|       /|\        </span><span class="far">/    \   </span><span class="mid">/      \          /    \</span>
  <span class="front">/ \     / | \      </span><span class="far">/      \ </span><span class="mid">/        \   </span><span class="near">/\   </span><span class="mid">/      \</span>
<span class="front">_/___\___/__|__\___ </span><span class="far">/      </span><span class="near">/\</span><span class="mid">/          \ </span><span class="near">/  \ </span><span class="mid">/        \  </span><span class="near">/</span>
                   <span class="front">\_     </span><span class="near">/  \           /    \          </span><span class="mid">\</span><span class="near">/</span>
     <span class="front">. '             \   </span><span class="near">/    \         /      \         /</span>
             <span class="front">' .      | </span><span class="near">/      \       </span><span class="front">/\       </span><span class="near">\    </span><span class="front">/\ </span><span class="near">/</span>
                      <span class="front">\_        </span><span class="near">\  </span><span class="front">/\ /__\       /\ /__\</span>
        <span class="front">.  '     . '    \        </span><span class="near">\</span><span class="front">/__\ ||       /__\ ||</span>
                        <span class="front">|         </span><span class="near">\</span><span class="front">||            ||</span><span class="near">\ /</span>
`.slice(1, -1);
