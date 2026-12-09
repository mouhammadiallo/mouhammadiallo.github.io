/* Portfolio de Mouhammad Diallo : contenu des projets.
   Chaque projet produit une carte dans « Projets » et sa fiche détaillée (voir script.js).
   fiche.technos : liste complète affichée dans la fiche (sinon « technos »).
   Code : chaque ligne est une liste de [couleur, texte] ; couleurs définies dans COULEURS_CODE (script.js). */
window.ICONES = {
  c: { couleur: "rgb(130, 143, 158)", svg: "<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M16.5921 9.1962s-.354-3.298-3.627-3.39c-3.2741-.09-4.9552 2.474-4.9552 6.14 0 3.6651 1.858 6.5972 5.0451 6.5972 3.184 0 3.5381-3.665 3.5381-3.665l6.1041.365s.36 3.31-2.196 5.836c-2.552 2.5241-5.6901 2.9371-7.8762 2.9201-2.19-.017-5.2261.034-8.1602-2.97-2.938-3.0101-3.436-5.9302-3.436-8.8002 0-2.8701.556-6.6702 4.047-9.5502C7.444.72 9.849 0 12.254 0c10.0422 0 10.7172 9.2602 10.7172 9.2602z\" ></path></svg>" },
  php: { couleur: "rgb(119, 123, 180)", svg: "<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M7.01 10.207h-.944l-.515 2.648h.838c.556 0 .97-.105 1.242-.314.272-.21.455-.559.55-1.049.092-.47.05-.802-.124-.995-.175-.193-.523-.29-1.047-.29zM12 5.688C5.373 5.688 0 8.514 0 12s5.373 6.313 12 6.313S24 15.486 24 12c0-3.486-5.373-6.312-12-6.312zm-3.26 7.451c-.261.25-.575.438-.917.551-.336.108-.765.164-1.285.164H5.357l-.327 1.681H3.652l1.23-6.326h2.65c.797 0 1.378.209 1.744.628.366.418.476 1.002.33 1.752a2.836 2.836 0 0 1-.305.847c-.143.255-.33.49-.561.703zm4.024.715l.543-2.799c.063-.318.039-.536-.068-.651-.107-.116-.336-.174-.687-.174H11.46l-.704 3.625H9.388l1.23-6.327h1.367l-.327 1.682h1.218c.767 0 1.295.134 1.586.401s.378.7.263 1.299l-.572 2.944h-1.389zm7.597-2.265a2.782 2.782 0 0 1-.305.847c-.143.255-.33.49-.561.703a2.44 2.44 0 0 1-.917.551c-.336.108-.765.164-1.286.164h-1.18l-.327 1.682h-1.378l1.23-6.326h2.649c.797 0 1.378.209 1.744.628.366.417.477 1.001.331 1.751zM17.766 10.207h-.943l-.516 2.648h.838c.557 0 .971-.105 1.242-.314.272-.21.455-.559.551-1.049.092-.47.049-.802-.125-.995s-.524-.29-1.047-.29z\" ></path></svg>" },
  mysql: { couleur: "rgb(68, 121, 161)", svg: "<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M16.405 5.501c-.115 0-.193.014-.274.033v.013h.014c.054.104.146.18.214.273.054.107.1.214.154.32l.014-.015c.094-.066.14-.172.14-.333-.04-.047-.046-.094-.08-.14-.04-.067-.126-.1-.18-.153zM5.77 18.695h-.927a50.854 50.854 0 00-.27-4.41h-.008l-1.41 4.41H2.45l-1.4-4.41h-.01a72.892 72.892 0 00-.195 4.41H0c.055-1.966.192-3.81.41-5.53h1.15l1.335 4.064h.008l1.347-4.064h1.095c.242 2.015.384 3.86.428 5.53zm4.017-4.08c-.378 2.045-.876 3.533-1.492 4.46-.482.716-1.01 1.073-1.583 1.073-.153 0-.34-.046-.566-.138v-.494c.11.017.24.026.386.026.268 0 .483-.075.647-.222.197-.18.295-.382.295-.605 0-.155-.077-.47-.23-.944L6.23 14.615h.91l.727 2.36c.164.536.233.91.205 1.123.4-1.064.678-2.227.835-3.483zm12.325 4.08h-2.63v-5.53h.885v4.85h1.745zm-3.32.135l-1.016-.5c.09-.076.177-.158.255-.25.433-.506.648-1.258.648-2.253 0-1.83-.718-2.746-2.155-2.746-.704 0-1.254.232-1.65.697-.43.508-.646 1.256-.646 2.245 0 .972.19 1.686.574 2.14.35.41.877.615 1.583.615.264 0 .506-.033.725-.098l1.325.772.36-.622zM15.5 17.588c-.225-.36-.337-.94-.337-1.736 0-1.393.424-2.09 1.27-2.09.443 0 .77.167.977.5.224.362.336.936.336 1.723 0 1.404-.424 2.108-1.27 2.108-.445 0-.77-.167-.978-.5zm-1.658-.425c0 .47-.172.856-.516 1.156-.344.3-.803.45-1.384.45-.543 0-1.064-.172-1.573-.515l.237-.476c.438.22.833.328 1.19.328.332 0 .593-.073.783-.22a.754.754 0 00.3-.615c0-.33-.23-.61-.648-.845-.388-.213-1.163-.657-1.163-.657-.422-.307-.632-.636-.632-1.177 0-.45.157-.81.47-1.085.315-.278.72-.415 1.22-.415.512 0 .98.136 1.4.41l-.213.476a2.726 2.726 0 00-1.064-.23c-.283 0-.502.068-.654.206a.685.685 0 00-.248.524c0 .328.234.61.666.85.393.215 1.187.67 1.187.67.433.305.648.63.648 1.168zm9.382-5.852c-.535-.014-.95.04-1.297.188-.1.04-.26.04-.274.167.055.053.063.14.11.214.08.134.218.313.346.407.14.11.28.216.427.31.26.16.555.255.81.416.145.094.293.213.44.313.073.05.12.14.214.172v-.02c-.046-.06-.06-.147-.105-.214-.067-.067-.134-.127-.2-.193a3.223 3.223 0 00-.695-.675c-.214-.146-.682-.35-.77-.595l-.013-.014c.146-.013.32-.066.46-.106.227-.06.435-.047.67-.106.106-.027.213-.06.32-.094v-.06c-.12-.12-.21-.283-.334-.395a8.867 8.867 0 00-1.104-.823c-.21-.134-.476-.22-.697-.334-.08-.04-.214-.06-.26-.127-.12-.146-.19-.34-.275-.514a17.69 17.69 0 01-.547-1.163c-.12-.262-.193-.523-.34-.763-.69-1.137-1.437-1.826-2.586-2.5-.247-.14-.543-.2-.856-.274-.167-.008-.334-.02-.5-.027-.11-.047-.216-.174-.31-.235-.38-.24-1.364-.76-1.644-.072-.18.434.267.862.422 1.082.115.153.26.328.34.5.047.116.06.235.107.356.106.294.207.622.347.897.073.14.153.287.247.413.054.073.146.107.167.227-.094.136-.1.334-.154.5-.24.757-.146 1.693.194 2.25.107.166.362.534.703.393.3-.12.234-.5.32-.835.02-.08.007-.133.048-.187v.015c.094.188.188.367.274.555.206.328.566.668.867.895.16.12.287.328.487.402v-.02h-.015c-.043-.058-.1-.086-.154-.133a3.445 3.445 0 01-.35-.4 8.76 8.76 0 01-.747-1.218c-.11-.21-.202-.436-.29-.643-.04-.08-.04-.2-.107-.24-.1.146-.247.273-.32.453-.127.288-.14.642-.188 1.01-.027.007-.014 0-.027.014-.214-.052-.287-.274-.367-.46-.2-.475-.233-1.238-.06-1.785.047-.14.247-.582.167-.716-.042-.127-.174-.2-.247-.303a2.478 2.478 0 01-.24-.427c-.16-.374-.24-.788-.414-1.162-.08-.173-.22-.354-.334-.513-.127-.18-.267-.307-.368-.52-.033-.073-.08-.194-.027-.274.014-.054.042-.075.094-.09.088-.072.335.022.422.062.247.1.455.194.662.334.094.066.195.193.315.226h.14c.214.047.455.014.655.073.355.114.675.28.962.46a5.953 5.953 0 012.085 2.286c.08.154.115.295.188.455.14.33.313.663.455.982.14.315.275.636.476.897.1.14.502.213.682.286.133.06.34.115.46.188.23.14.454.3.67.454.11.076.443.243.463.378z\" ></path></svg>" },
  springboot: { couleur: "rgb(96, 158, 55)", svg: "<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"m23.693 10.7058-4.73-8.1844c-.4094-.7106-1.4166-1.2942-2.2402-1.2942H7.2725c-.819 0-1.8308.5836-2.2402 1.2942L.307 10.7058c-.4095.7106-.4095 1.873 0 2.5837l4.7252 8.189c.4094.7107 1.4166 1.2943 2.2402 1.2943h9.455c.819 0 1.826-.5836 2.2402-1.2942l4.7252-8.189c.4095-.7107.4095-1.8732 0-2.5838zM10.9763 5.7547c0-.5365.4377-.9742.9742-.9742s.9742.4377.9742.9742v5.8217c0 .5366-.4377.9742-.9742.9742s-.9742-.4376-.9742-.9742zm.9742 12.4294c-3.6427 0-6.6077-2.965-6.6077-6.6077.0047-2.0896.993-4.0521 2.6685-5.304a.8657.8657 0 0 1 1.2142.1788.8657.8657 0 0 1-.1788 1.2143c-2.1602 1.6048-2.612 4.6592-1.0072 6.8194 1.6049 2.1603 4.6593 2.612 6.8195 1.0072 1.2378-.9177 1.9673-2.372 1.9673-3.9157a4.8972 4.8972 0 0 0-1.9861-3.925c-.386-.2824-.466-.8284-.1836-1.2143.2824-.386.8283-.466 1.2143-.1835 1.6895 1.2471 2.6826 3.2238 2.6873 5.3228 0 3.6474-2.965 6.6077-6.6077 6.6077z\" ></path></svg>" },
  react: { couleur: "rgb(66, 149, 171)", svg: "<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z\" ></path></svg>" },
  mongodb: { couleur: "rgb(71, 162, 72)", svg: "<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M17.193 9.555c-1.264-5.58-4.252-7.414-4.573-8.115-.28-.394-.53-.954-.735-1.44-.036.495-.055.685-.523 1.184-.723.566-4.438 3.682-4.74 10.02-.282 5.912 4.27 9.435 4.888 9.884l.07.05A73.49 73.49 0 0111.91 24h.481c.114-1.032.284-2.056.51-3.07.417-.296.604-.463.85-.693a11.342 11.342 0 003.639-8.464c.01-.814-.103-1.662-.197-2.218zm-5.336 8.195s0-8.291.275-8.29c.213 0 .49 10.695.49 10.695-.381-.045-.765-1.76-.765-2.405z\" ></path></svg>" },
  websocket: { couleur: null, svg: "<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M8 3 4 7l4 4 M4 7h16 m16 21 4-4-4-4 M20 17H4\" ></path></svg>" },
  gns3: { couleur: null, svg: "<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M17.0 16.0h4.0a1.0 1.0 0 0 1 1.0 1.0v4.0a1.0 1.0 0 0 1 -1.0 1.0h-4.0a1.0 1.0 0 0 1 -1.0 -1.0v-4.0a1.0 1.0 0 0 1 1.0 -1.0Z M3.0 16.0h4.0a1.0 1.0 0 0 1 1.0 1.0v4.0a1.0 1.0 0 0 1 -1.0 1.0h-4.0a1.0 1.0 0 0 1 -1.0 -1.0v-4.0a1.0 1.0 0 0 1 1.0 -1.0Z M10.0 2.0h4.0a1.0 1.0 0 0 1 1.0 1.0v4.0a1.0 1.0 0 0 1 -1.0 1.0h-4.0a1.0 1.0 0 0 1 -1.0 -1.0v-4.0a1.0 1.0 0 0 1 1.0 -1.0Z M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3 M12 12V8\" ></path></svg>" },
  bouclier: { couleur: null, svg: "<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z m9 12 2 2 4-4\" ></path></svg>" },
  routage: { couleur: null, svg: "<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3.0 19.0a3.0 3.0 0 1 0 6.0 0a3.0 3.0 0 1 0 -6.0 0 M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15 M15.0 5.0a3.0 3.0 0 1 0 6.0 0a3.0 3.0 0 1 0 -6.0 0\" ></path></svg>" },
  radius: { couleur: "rgb(172, 135, 25)", svg: "<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M12.504 0c-.155 0-.315.008-.48.021-4.226.333-3.105 4.807-3.17 6.298-.076 1.092-.3 1.953-1.05 3.02-.885 1.051-2.127 2.75-2.716 4.521-.278.832-.41 1.684-.287 2.489a.424.424 0 00-.11.135c-.26.268-.45.6-.663.839-.199.199-.485.267-.797.4-.313.136-.658.269-.864.68-.09.189-.136.394-.132.602 0 .199.027.4.055.536.058.399.116.728.04.97-.249.68-.28 1.145-.106 1.484.174.334.535.47.94.601.81.2 1.91.135 2.774.6.926.466 1.866.67 2.616.47.526-.116.97-.464 1.208-.946.587-.003 1.23-.269 2.26-.334.699-.058 1.574.267 2.577.2.025.134.063.198.114.333l.003.003c.391.778 1.113 1.132 1.884 1.071.771-.06 1.592-.536 2.257-1.306.631-.765 1.683-1.084 2.378-1.503.348-.199.629-.469.649-.853.023-.4-.2-.811-.714-1.376v-.097l-.003-.003c-.17-.2-.25-.535-.338-.926-.085-.401-.182-.786-.492-1.046h-.003c-.059-.054-.123-.067-.188-.135a.357.357 0 00-.19-.064c.431-1.278.264-2.55-.173-3.694-.533-1.41-1.465-2.638-2.175-3.483-.796-1.005-1.576-1.957-1.56-3.368.026-2.152.236-6.133-3.544-6.139zm.529 3.405h.013c.213 0 .396.062.584.198.19.135.33.332.438.533.105.259.158.459.166.724 0-.02.006-.04.006-.06v.105a.086.086 0 01-.004-.021l-.004-.024a1.807 1.807 0 01-.15.706.953.953 0 01-.213.335.71.71 0 00-.088-.042c-.104-.045-.198-.064-.284-.133a1.312 1.312 0 00-.22-.066c.05-.06.146-.133.183-.198.053-.128.082-.264.088-.402v-.02a1.21 1.21 0 00-.061-.4c-.045-.134-.101-.2-.183-.333-.084-.066-.167-.132-.267-.132h-.016c-.093 0-.176.03-.262.132a.8.8 0 00-.205.334 1.18 1.18 0 00-.09.4v.019c.002.089.008.179.02.267-.193-.067-.438-.135-.607-.202a1.635 1.635 0 01-.018-.2v-.02a1.772 1.772 0 01.15-.768c.082-.22.232-.406.43-.533a.985.985 0 01.594-.2zm-2.962.059h.036c.142 0 .27.048.399.135.146.129.264.288.344.465.09.199.14.4.153.667v.004c.007.134.006.2-.002.266v.08c-.03.007-.056.018-.083.024-.152.055-.274.135-.393.2.012-.09.013-.18.003-.267v-.015c-.012-.133-.04-.2-.082-.333a.613.613 0 00-.166-.267.248.248 0 00-.183-.064h-.021c-.071.006-.13.04-.186.132a.552.552 0 00-.12.27.944.944 0 00-.023.33v.015c.012.135.037.2.08.334.046.134.098.2.166.268.01.009.02.018.034.024-.07.057-.117.07-.176.136a.304.304 0 01-.131.068 2.62 2.62 0 01-.275-.402 1.772 1.772 0 01-.155-.667 1.759 1.759 0 01.08-.668 1.43 1.43 0 01.283-.535c.128-.133.26-.2.418-.2zm1.37 1.706c.332 0 .733.065 1.216.399.293.2.523.269 1.052.468h.003c.255.136.405.266.478.399v-.131a.571.571 0 01.016.47c-.123.31-.516.643-1.063.842v.002c-.268.135-.501.333-.775.465-.276.135-.588.292-1.012.267a1.139 1.139 0 01-.448-.067 3.566 3.566 0 01-.322-.198c-.195-.135-.363-.332-.612-.465v-.005h-.005c-.4-.246-.616-.512-.686-.71-.07-.268-.005-.47.193-.6.224-.135.38-.271.483-.336.104-.074.143-.102.176-.131h.002v-.003c.169-.202.436-.47.839-.601.139-.036.294-.065.466-.065zm2.8 2.142c.358 1.417 1.196 3.475 1.735 4.473.286.534.855 1.659 1.102 3.024.156-.005.33.018.513.064.646-1.671-.546-3.467-1.089-3.966-.22-.2-.232-.335-.123-.335.59.534 1.365 1.572 1.646 2.757.13.535.16 1.104.021 1.67.067.028.135.06.205.067 1.032.534 1.413.938 1.23 1.537v-.043c-.06-.003-.12 0-.18 0h-.016c.151-.467-.182-.825-1.065-1.224-.915-.4-1.646-.336-1.77.465-.008.043-.013.066-.018.135-.068.023-.139.053-.209.064-.43.268-.662.669-.793 1.187-.13.533-.17 1.156-.205 1.869v.003c-.02.334-.17.838-.319 1.35-1.5 1.072-3.58 1.538-5.348.334a2.645 2.645 0 00-.402-.533 1.45 1.45 0 00-.275-.333c.182 0 .338-.03.465-.067a.615.615 0 00.314-.334c.108-.267 0-.697-.345-1.163-.345-.467-.931-.995-1.788-1.521-.63-.4-.986-.87-1.15-1.396-.165-.534-.143-1.085-.015-1.645.245-1.07.873-2.11 1.274-2.763.107-.065.037.135-.408.974-.396.751-1.14 2.497-.122 3.854a8.123 8.123 0 01.647-2.876c.564-1.278 1.743-3.504 1.836-5.268.048.036.217.135.289.202.218.133.38.333.59.465.21.201.477.335.876.335.039.003.075.006.11.006.412 0 .73-.134.997-.268.29-.134.52-.334.74-.4h.005c.467-.135.835-.402 1.044-.7zm2.185 8.958c.037.6.343 1.245.882 1.377.588.134 1.434-.333 1.791-.765l.211-.01c.315-.007.577.01.847.268l.003.003c.208.199.305.53.391.876.085.4.154.78.409 1.066.486.527.645.906.636 1.14l.003-.007v.018l-.003-.012c-.015.262-.185.396-.498.595-.63.401-1.746.712-2.457 1.57-.618.737-1.37 1.14-2.036 1.191-.664.053-1.237-.2-1.574-.898l-.005-.003c-.21-.4-.12-1.025.056-1.69.176-.668.428-1.344.463-1.897.037-.714.076-1.335.195-1.814.12-.465.308-.797.641-.984l.045-.022zm-10.814.049h.01c.053 0 .105.005.157.014.376.055.706.333 1.023.752l.91 1.664.003.003c.243.533.754 1.064 1.189 1.637.434.598.77 1.131.729 1.57v.006c-.057.744-.48 1.148-1.125 1.294-.645.135-1.52.002-2.395-.464-.968-.536-2.118-.469-2.857-.602-.369-.066-.61-.2-.723-.4-.11-.2-.113-.602.123-1.23v-.004l.002-.003c.117-.334.03-.752-.027-1.118-.055-.401-.083-.71.043-.94.16-.334.396-.4.69-.533.294-.135.64-.202.915-.47h.002v-.002c.256-.268.445-.601.668-.838.19-.201.38-.336.663-.336zm7.159-9.074c-.435.201-.945.535-1.488.535-.542 0-.97-.267-1.28-.466-.154-.134-.28-.268-.373-.335-.164-.134-.144-.333-.074-.333.109.016.129.134.199.2.096.066.215.2.36.333.292.2.68.467 1.167.467.485 0 1.053-.267 1.398-.466.195-.135.445-.334.648-.467.156-.136.149-.267.279-.267.128.016.034.134-.147.332a8.097 8.097 0 01-.69.468zm-1.082-1.583V5.64c-.006-.02.013-.042.029-.05.074-.043.18-.027.26.004.063 0 .16.067.15.135-.006.049-.085.066-.135.066-.055 0-.092-.043-.141-.068-.052-.018-.146-.008-.163-.065zm-.551 0c-.02.058-.113.049-.166.066-.047.025-.086.068-.14.068-.05 0-.13-.02-.136-.068-.01-.066.088-.133.15-.133.08-.031.184-.047.259-.005.019.009.036.03.03.05v.02h.003z\" ></path></svg>" },
  python: { couleur: "rgb(55, 118, 171)", svg: "<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M11.858 0c-.978.005-1.913.088-2.736.234C6.7.662 6.26 1.558 6.26 3.21v2.182h5.725v.727H4.111c-1.664 0-3.121 1-3.577 2.903-.526 2.181-.549 3.542 0 5.82.407 1.694 1.379 2.902 3.043 2.902h1.969v-2.616c0-1.89 1.635-3.557 3.576-3.557h5.72c1.591 0 2.862-1.31 2.862-2.91v-5.45c0-1.553-1.309-2.718-2.863-2.977A18 18 0 0 0 11.858 0M8.762 1.755c.591 0 1.074.491 1.074 1.095 0 .601-.483 1.087-1.074 1.087A1.08 1.08 0 0 1 7.688 2.85c0-.604.48-1.095 1.074-1.095m9.656 4.364v2.543c0 1.971-1.671 3.63-3.577 3.63H9.122c-1.566 0-2.862 1.34-2.862 2.91v5.452c0 1.551 1.349 2.464 2.862 2.91 1.813.532 3.55.628 5.72 0 1.44-.418 2.862-1.258 2.862-2.91V18.47h-5.719v-.727h8.582c1.664 0 2.284-1.16 2.862-2.903.598-1.793.573-3.518 0-5.819-.41-1.656-1.196-2.903-2.862-2.903zm-3.216 13.807a1.08 1.08 0 0 1 1.074 1.088c0 .604-.48 1.094-1.074 1.094-.592 0-1.075-.49-1.075-1.094 0-.601.483-1.088 1.075-1.088\" ></path></svg>" },
  pandas: { couleur: "rgb(21, 4, 88)", svg: "<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M16.922 0h2.623v18.104h-2.623zm-4.126 12.94h2.623v2.57h-2.623zm0-7.037h2.623v5.446h-2.623zm0 11.197h2.623v5.446h-2.623zM4.456 5.896h2.622V24H4.455zm4.213 2.559h2.623v2.57H8.67zm0 4.151h2.623v5.447H8.67zm0-11.187h2.623v5.446H8.67Z\" ></path></svg>" },
  matplotlib: { couleur: null, svg: "<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 3v16a2 2 0 0 0 2 2h16 M7 16h8 M7 11h12 M7 6h3\" ></path></svg>" },
  asterisk: { couleur: "rgb(216, 126, 26)", svg: "<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M14.92474 1.7776c-1.5868-.006-2.72634.1583-4.0059.57625-.4307.1407-1.11947.41114-1.53049.60105s-1.17324.62818-1.69469.97591-1.31453.95274-1.76285 1.3415c-.4483.38876-1.13243 1.07288-1.52119 1.5212-.38875.44831-.93594 1.1598-1.21447 1.58005s-.52234.7479-.54218.72806c-.0821-.0821.68021-1.55226 1.21138-2.336l.57006-.8427-.61344.59485c-.33697.32716-.9366 1.0258-1.3353 1.55217s-.92949 1.32942-1.17729 1.78453c-.2478.45513-.59826 1.25105-.77764 1.76906l-.3253.94182v.18686c-.14567.47425-.20618.82312-.20545 1.37674.003.60684.0609 1.08074.20544 1.61182v.19538l.26954.79313c.14744.4362.43545 1.08232.64132 1.43444.20587.35211.6835.96441 1.05957 1.36318.37607.39876.97836.9227 1.3384 1.1618 1.07417.71335 2.16188 1.14074 3.5288 1.38487.43621.0779 1.3454.14382 2.01998.14871.6746.005 1.6949-.0605 2.26785-.1456s1.5643-.30574 2.20278-.48952c.6385-.18377 1.62088-.5359 2.1842-.78383l1.02548-.44923.65062.19518c.73972.2239 4.10778.98772 4.15461.94184.0169-.0165-.36632-.8263-.85199-1.80002l-.88297-1.77214.78383-.94184c.43255-.518 1.03592-1.3173 1.3384-1.77524.3025-.45795.76326-1.2833 1.0255-1.8341.26222-.5508.56867-1.3353.68158-1.74426.11292-.40896.25185-1.1359.30672-1.61724.0689-.60404.0673-1.14149-.006-1.73496-.0586-.4729-.21192-1.16555-.34079-1.53668s-.42997-1.01806-.6661-1.43754c-.54074-.96059-1.69132-2.13154-2.525-2.57147-.33479-.17667-.63723-.3222-.67539-.3222-.0382 0 .15568.17987.43374.39966.55794.44102 1.24622 1.27072 1.58625 1.91155l.22307.41516-.22307-.29743c-.12202-.16358-.55922-.63692-.97282-1.05027-.57349-.57315-.95288-.85022-1.59555-1.168-.548-.27098-1.18938-.48753-1.8341-.62273-.73249-.1536-1.36683-.20995-2.42895-.21377zm-.0496 1.09674c1.0863.002 1.5545.0494 2.15941.21068.4251.11334 1.07198.3469 1.43754.5205.47067.22351.88578.5356 1.41895 1.06885.57816.57824.84717.94844 1.16491 1.59555.22757.46348.4809 1.155.56076 1.53668.0799.3817.14467 1.03524.14562 1.45303.003 1.31394-.3635 2.79464-1.04098 4.198-.18427.38169-.52577.98397-.75905 1.3384s-.77228 1.0048-1.19588 1.44684c-.4236.44202-.76835.83226-.76835.86438 0 .0321.35691.60325.79313 1.27024s.79313 1.2502.79313 1.29503c0 .0448-.0232.0805-.0527.0805s-.69262-.24538-1.47162-.54527-1.53096-.54528-1.6699-.54528c-.13895 0-.49078.10608-.78384.23546-.96736.42709-2.77125.95962-3.74256 1.10604-.52582.0793-1.31114.13955-1.74736.13322-1.57475-.0228-2.75872-.2955-4.11434-.94803-.79414-.38227-1.07524-.58708-1.79383-1.30742-.64984-.65144-.93938-1.03166-1.21447-1.59865-.19842-.40895-.42859-1.01031-.5112-1.3353-.21292-.83764-.19273-2.23255.0465-3.1849.10833-.4313.4223-1.23948.69708-1.79693.2748-.55745.76385-1.36438 1.08745-1.79383s.9908-1.16322 1.48092-1.62963c.95198-.90593 2.10627-1.72182 3.23136-2.28333.97376-.48599 2.268-.92608 3.45134-1.1742.75897-.15914 1.35506-.21232 2.39797-.21068zM10.7033 5.2787l.0409 1.89897c.0351 1.63358.0207 1.89128-.1036 1.8436-.0794-.0305-.80422-.48575-1.61046-1.01155s-1.47836-.94257-1.49369-.92635c-.0823.0871-1.33617 2.22031-1.33627 2.27346-.00008.0346.73564.48078 1.63505.99141s1.63543.95078 1.63543.97805c0 .0273-.73602.46741-1.63543.97805s-1.63513.95676-1.63505.9914c.0001.0536 1.25446 2.18701 1.33724 2.27443.0159.0168.75297-.4196 1.63795-.9699l1.6091-1.0007-.0407 1.88715-.0405 1.88716h2.76277l-.0711-1.89394c-.0585-1.55786-.048-1.8797.0598-1.81397.0721.0439.73181.4535 1.46601.91028s1.41202.87183 1.50628.92228c.14504.0776.27851-.087.86864-1.07099.49096-.81865.66132-1.18318.57568-1.2321-.0669-.0382-.82975-.46984-1.69527-.95907l-1.57367-.88956.23527-.14813c.1294-.0815.88216-.51577 1.67281-.96526s1.44714-.82465 1.45884-.8336c.0117-.009-.2923-.53914-.67559-1.17826-.45485-.75844-.73775-1.13783-.81443-1.0923-.0646.0384-.49675.31373-.96023.6119-.46348.29815-1.1465.73747-1.5179.9763l-.6754.43412.0705-1.93634.0703-1.93654H12.085zM2.5788 9.24433c.00078-.00004.002 0 .003 0 .0273 0 .0496.0223.0496.0496s-.0223.0496-.0496.0496a.0497.0497 0 0 1-.0496-.0496c0-.0264.021-.0482.047-.0496z\" ></path></svg>" },
  sip: { couleur: null, svg: "<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z\" ></path></svg>" },
  xmpp: { couleur: "rgb(0, 43, 92)", svg: "<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"m3.401 4.594 1.025.366 3.08.912c-.01.18-.016.361-.016.543 0 3.353 1.693 7.444 4.51 10.387 2.817-2.943 4.51-7.034 4.51-10.387 0-.182-.006-.363-.016-.543l3.08-.912 1.025-.366L24 3.276C23.854 8.978 19.146 14.9 13.502 18.17c1.302 1.028 2.778 1.81 4.388 2.215v.114l.004.001v.224a14.55 14.55 0 0 1-4.829-1.281A20.909 20.909 0 0 1 12 18.966c-.353.17-.708.329-1.065.477a14.55 14.55 0 0 1-4.829 1.281V20.5l.004-.001v-.113c1.61-.406 3.086-1.188 4.389-2.216C4.854 14.9.146 8.978 0 3.276l3.401 1.318Z\" ></path></svg>" },
  postfix: { couleur: null, svg: "<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4.0 4.0h16.0a2.0 2.0 0 0 1 2.0 2.0v12.0a2.0 2.0 0 0 1 -2.0 2.0h-16.0a2.0 2.0 0 0 1 -2.0 -2.0v-12.0a2.0 2.0 0 0 1 2.0 -2.0Z m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7\" ></path></svg>" }
};

window.PROJETS = [
  {
    titre: "Moteur de routage par tables de hachage",
    image: "assets/img/hash.jpg",
    technos: "C, structures de données",
    icones: ["c"],
    resume: "Application de routage de paquets en C : l’adresse IP de destination est hachée pour retrouver directement l’interface de sortie, sans parcourir toute la table.",
    fenetre: {type: "editeur", titre: "routage.c", position: "right: 4%; bottom: -1px"},
    code: [
      [["com","// recherche de la route la plus spécifique"]],
      [["mot","unsigned"],["txt"," "],["fn","hash"],["txt","("],["mot","uint32_t"],["txt"," prefix, "],["mot","uint8_t"],["txt"," len) {"]],
      [["txt","    "],["mot","return"],["txt"," (prefix ^ (len * 2654435761u)) % TABLE_SIZE;"]],
      [["txt","}"]],
      [["txt"," "]],
      [["type","Route"],["txt"," *"],["fn","lookup"],["txt","("],["type","Table"],["txt"," *t, "],["mot","uint32_t"],["txt"," dst) {"]],
      [["txt","    "],["mot","for"],["txt"," ("],["mot","int"],["txt"," len = 32; len >= 0; len--) {"]],
      [["txt","        "],["mot","uint32_t"],["txt"," p = dst & "],["fn","mask"],["txt","(len);"]],
      [["txt","        "],["mot","for"],["txt"," ("],["type","Route"],["txt"," *r = t->buckets["],["fn","hash"],["txt","(p, len)]; r; r = r->next)"]]
    ],
    fiche: {
      intro: "Projet d’algorithmique et structures de données en Licence 2, réalisé en équipe. Il s’agissait de concevoir une application de routage de paquets qui retrouve rapidement le chemin d’un paquet grâce aux tables de hachage.",
      sections: [
        {
          titre: "Fonctionnement",
          etapes: [
            "L’adresse IP de destination du paquet est hachée pour calculer sa position dans la table.",
            "Le programme cherche la route stockée à cette position.",
            "Si la route existe, le paquet part par l’interface associée.",
            "Sinon, la route par défaut prend le relais."
          ]
        },
        {
          titre: "Ce que fait l’application",
          points: [
            "Ajout, recherche et suppression de routes, avec contrôle des doublons",
            "Gestion des collisions par chaînage, mémoire allouée et libérée dynamiquement",
            "Routage de paquets avec un historique des envois",
            "Journal et statistiques par adresse IP",
            "Une partie théorique sur les fonctions de hachage et la gestion des collisions"
          ]
        }
      ]
    }
  },
  {
    titre: "LocAutoZIG",
    image: "assets/img/loc.jpg",
    technos: "PHP, SQL, plateforme web",
    icones: ["php","mysql"],
    resume: "Plateforme web qui informatise une agence de location de véhicules, de l’inscription vérifiée du client jusqu’à la restitution du véhicule et de la caution.",
    fenetre: {type: "editeur", titre: "reservations.php", position: "left: 4%; top: 8%"},
    code: [
      [["mot","<?php"]],
      [["com","// réservations à venir, triées par date de début"]],
      [["var","$sql"],["txt"," = \"SELECT v.modele, r.debut, r.fin, r.statut"]],
      [["txt","        FROM reservation r"]],
      [["txt","        JOIN vehicule v ON v.id = r.vehicule_id"]],
      [["txt","        WHERE r.debut >= :jour ORDER BY r.debut\";"]],
      [["var","$stmt"],["txt"," = "],["var","$pdo"],["txt","->"],["fn","prepare"],["txt","("],["var","$sql"],["txt",");"]],
      [["var","$stmt"],["txt","->"],["fn","execute"],["txt","(["],["str","'jour'"],["txt"," => "],["fn","date"],["txt","("],["str","'Y-m-d'"],["txt",")]);"]]
    ],
    fiche: {
      technos: "HTML, CSS, JavaScript, PHP, SQL, WampServer",
      intro: "Application web qui informatise une agence de location de véhicules. Elle remplace les documents papier et les fichiers dispersés, qui rendent difficile de savoir quels véhicules sont libres, de vérifier les documents des clients et de suivre les cautions.",
      sections: [
        {
          titre: "Côté administrateur",
          points: [
            "Gestion du parc : citadines, berlines, SUV, vans, camions, bus, motos et tricycles, avec une fiche technique et des photos par véhicule",
            "Vérification des pièces d’identité et des permis, puis validation ou refus des inscriptions",
            "Suivi des réservations, des rendez-vous, des contrats et des restitutions"
          ]
        },
        {
          titre: "Côté client",
          points: [
            "Création de compte et envoi des documents justificatifs",
            "Consultation du catalogue, des équipements et des disponibilités",
            "Réservation d’une période et confirmation d’un rendez-vous en agence"
          ]
        },
        {
          titre: "Parcours d’une location",
          etapes: [
            "Le client choisit un véhicule et une période.",
            "La plateforme vérifie qu’aucune autre réservation ne chevauche cette période.",
            "Un rendez-vous en agence est proposé, puis confirmé par le client.",
            "En agence : signature du contrat, dépôt de la caution et remise des clés.",
            "Au retour, un constat décide si la caution est rendue ou retenue, puis le véhicule revient dans le parc."
          ]
        }
      ]
    }
  },
  {
    titre: "CampusConnect UASZ",
    image: "assets/img/campus.jpg",
    technos: "Spring Boot, React, MongoDB, WebSocket",
    icones: ["springboot","react","mongodb","websocket"],
    resume: "Réseau social interne qui réunit en temps réel la vie du campus de l’UASZ, jusque-là dispersée entre groupes WhatsApp, affiches et annonces orales.",
    fenetre: {type: "editeur", titre: "MessageController.java", position: "right: 4%; top: 8%"},
    code: [
      [["fn","@Controller"]],
      [["mot","public"],["txt"," "],["mot","class"],["txt"," MessageController {"]],
      [["txt"," "]],
      [["txt","    "],["mot","private"],["txt"," "],["mot","final"],["txt"," "],["type","MessageRepository"],["txt"," repo;"]],
      [["txt"," "]],
      [["txt","    "],["com","// diffusion en temps réel à tout le campus"]],
      [["txt","    "],["fn","@MessageMapping"],["txt","("],["str","\"/chat.send\""],["txt",")"]],
      [["txt","    "],["fn","@SendTo"],["txt","("],["str","\"/topic/campus\""],["txt",")"]],
      [["txt","    "],["mot","public"],["txt"," "],["type","Message"],["txt"," "],["fn","send"],["txt","("],["fn","@Payload"],["txt"," "],["type","Message"],["txt"," msg) {"]]
    ],
    fiche: {
      technos: "Spring Boot, React, MongoDB, WebSocket, Redis",
      intro: "À l’UASZ, l’information circule par des groupes WhatsApp non officiels, des affiches et des annonces orales : événements manqués, cours perdus, petites annonces éparpillées. CampusConnect réunit cette vie de campus dans un réseau social interne, sous la gouvernance de l’université.",
      sections: [
        {
          titre: "Fonctionnalités",
          points: [
            "Profils avec filière, niveau, compétences et réseaux",
            "Fil d’actualité avec publications, commentaires, partages et stories de 24 h",
            "Messagerie directe et groupes de discussion en temps réel",
            "Événements avec inscription et rappels automatiques",
            "Petites annonces : covoiturage, colocation, objets perdus ou trouvés",
            "Espace ressources : cours, TD et annales classés par UFR et par niveau",
            "Modération : signalements, tableau de bord et sanctions"
          ]
        },
        {
          titre: "Contraintes techniques",
          points: [
            "Authentification JWT avec des rôles : administrateur, modérateur, enseignant, étudiant, personnel",
            "API REST documentée avec Swagger / OpenAPI 3.0",
            "Interface pensée d’abord pour le mobile, consultation hors ligne partielle grâce à un Service Worker",
            "Messages livrés en moins de 500 ms, sans rechargement de la page"
          ]
        }
      ]
    }
  },
  {
    titre: "Infrastructure réseau sécurisée",
    image: "assets/img/gns3.jpg",
    technos: "GNS3, ACL, routage",
    icones: ["gns3","bouclier","routage"],
    resume: "Réseau d’entreprise simulé sous GNS3 où chaque flux entre sous-réseaux est explicitement autorisé ou bloqué par des listes de contrôle d’accès.",
    fenetre: {type: "terminal", titre: "admin@R1: ~ (show run)", position: "left: 4%; bottom: -1px"},
    code: [
      [["com","! R1 : filtrage du VLAN serveurs"]],
      [["mot","ip"],["txt"," "],["mot","access-list"],["txt"," "],["mot","extended"],["txt"," "],["type","SERVEURS-IN"]],
      [["txt"," "],["mot","permit"],["txt"," tcp "],["num","10.10.10.0"],["txt"," "],["num","0.0.0.255"],["txt"," "],["mot","host"],["txt"," "],["num","10.20.0.5"],["txt"," "],["mot","eq"],["txt"," "],["num","443"]],
      [["txt"," "],["mot","permit"],["txt"," udp "],["mot","any"],["txt"," "],["mot","host"],["txt"," "],["num","10.20.0.53"],["txt"," "],["mot","eq"],["txt"," "],["num","53"]],
      [["txt"," "],["mot","deny"],["txt"," "],["mot","ip"],["txt"," "],["num","10.30.0.0"],["txt"," "],["num","0.0.255.255"],["txt"," "],["num","10.20.0.0"],["txt"," "],["num","0.0.0.255"],["txt"," "],["mot","log"]],
      [["txt"," "],["mot","permit"],["txt"," "],["mot","ip"],["txt"," "],["mot","any"],["txt"," "],["mot","any"]],
      [["com","!"]],
      [["mot","interface"],["txt"," "],["type","GigabitEthernet0/1.20"]],
      [["txt"," "],["mot","encapsulation"],["txt"," "],["mot","dot1Q"],["txt"," "],["num","20"]]
    ],
    fiche: {
      technos: "GNS3, Cisco IOS, ACL, routage",
      intro: "Simulation sous GNS3 d’un réseau d’entreprise où les flux entre sous-réseaux sont contrôlés par des listes de contrôle d’accès (ACL).",
      sections: [
        {
          titre: "Ce qui a été fait",
          points: [
            "Topologie de routeurs et de commutateurs Cisco simulée sous GNS3",
            "Routage entre plusieurs sous-réseaux",
            "ACL appliquées sur les interfaces des routeurs pour autoriser ou bloquer des flux précis",
            "Vérification de chaque règle par des tests de connectivité"
          ]
        }
      ]
    }
  },
  {
    titre: "Portail captif Wi-Fi",
    image: "assets/img/wifi.jpg",
    technos: "FreeRADIUS, MySQL, iptables",
    icones: ["bouclier","mysql","bouclier","radius"],
    resume: "Accès Wi-Fi du campus soumis à une authentification centralisée : identifiants vérifiés par FreeRADIUS sur MySQL, accès ouvert par iptables et sessions journalisées.",
    fenetre: {type: "terminal", titre: "root@portail: ~", position: "right: 4%; bottom: 8%"},
    code: [
      [["com","#!/bin/bash"]],
      [["com","# tout client non authentifié est marqué puis redirigé"]],
      [["mot","iptables"],["txt"," "],["type","-t"],["txt"," mangle "],["type","-N"],["txt"," captif"]],
      [["mot","iptables"],["txt"," "],["type","-t"],["txt"," mangle "],["type","-A"],["txt"," PREROUTING "],["type","-i"],["txt"," wlan0 "],["type","-j"],["txt"," captif"]],
      [["mot","iptables"],["txt"," "],["type","-t"],["txt"," mangle "],["type","-A"],["txt"," captif "],["type","-j"],["txt"," MARK "],["type","--set-mark"],["txt"," "],["num","99"]],
      [["mot","iptables"],["txt"," "],["type","-t"],["txt"," nat "],["type","-A"],["txt"," PREROUTING "],["type","-i"],["txt"," wlan0 "],["type","-p"],["txt"," tcp "],["type","--dport"],["txt"," "],["num","80"],["txt"," \\"]],
      [["txt","    "],["type","-m"],["txt"," mark "],["type","--mark"],["txt"," "],["num","99"],["txt"," "],["type","-j"],["txt"," DNAT "],["type","--to-destination"],["txt"," "],["num","10.0.0.1:80"]],
      [["mot","iptables"],["txt"," "],["type","-A"],["txt"," FORWARD "],["type","-i"],["txt"," wlan0 "],["type","-m"],["txt"," mark "],["type","--mark"],["txt"," "],["num","99"],["txt"," "],["type","-j"],["txt"," DROP"]]
    ],
    fiche: {
      technos: "FreeRADIUS, MySQL, iptables, Linux",
      intro: "Un Wi-Fi ouvert expose à des accès non autorisés, à la congestion et à l’impossibilité d’identifier les utilisateurs, alors que la réglementation sénégalaise impose de conserver les journaux de connexion. Le projet dote l’UASZ d’un accès Wi-Fi soumis à une authentification centralisée.",
      sections: [
        {
          titre: "Objectifs",
          points: [
            "Portail captif fonctionnel sur le réseau du campus",
            "Authentification centralisée avec FreeRADIUS et MySQL",
            "Profils d’utilisateurs avec des politiques d’accès différentes",
            "Interface web d’administration",
            "Protection du portail contre les attaques courantes",
            "Journalisation de toutes les connexions"
          ]
        },
        {
          titre: "Processus d’authentification",
          etapes: [
            "L’appareil se connecte au Wi-Fi et reçoit une adresse IP par DHCP.",
            "Il tente d’ouvrir une page web.",
            "Le pare-feu iptables intercepte la requête et redirige vers la page de connexion.",
            "L’utilisateur saisit ses identifiants.",
            "Le portail les transmet au serveur RADIUS.",
            "FreeRADIUS les vérifie dans la base MySQL.",
            "En cas de succès, iptables ouvre l’accès à Internet pour l’adresse MAC de l’appareil.",
            "La session est journalisée en base pour la traçabilité."
          ]
        }
      ]
    }
  },
  {
    titre: "FreshFood Express",
    image: "assets/img/fresh.jpg",
    technos: "Python, Pandas, Matplotlib",
    icones: ["python","pandas","matplotlib"],
    resume: "Analyse des données de 5 000 clients d’un service de livraison de repas pour comprendre pourquoi beaucoup arrêtent après une ou deux commandes.",
    fenetre: {type: "editeur", titre: "fidelisation.py", position: "left: 4%; bottom: -1px"},
    code: [
      [["mot","import"],["txt"," pandas "],["mot","as"],["txt"," "],["type","pd"]],
      [["txt"," "]],
      [["txt","cmd = "],["type","pd"],["txt","."],["fn","read_csv"],["txt","("],["str","\"commandes.csv\""],["txt",", parse_dates=["],["str","\"date\""],["txt","])"]],
      [["txt","fin = cmd["],["str","\"date\""],["txt","]."],["fn","max"],["txt","()"]],
      [["txt"," "]],
      [["txt","rfm = cmd."],["fn","groupby"],["txt","("],["str","\"client_id\""],["txt",")."],["fn","agg"],["txt","("]],
      [["txt","    recence=("],["str","\"date\""],["txt",", "],["mot","lambda"],["txt"," d: (fin - d."],["fn","max"],["txt","()).days),"]],
      [["txt","    frequence=("],["str","\"commande_id\""],["txt",", "],["str","\"count\""],["txt","),"]],
      [["txt","    montant=("],["str","\"total\""],["txt",", "],["str","\"sum\""],["txt","),"]]
    ],
    fiche: {
      technos: "Python, NumPy, Pandas, Matplotlib, Seaborn, scikit-learn",
      intro: "FreshFood Express livre des repas à domicile. Beaucoup de ses clients passent une ou deux commandes puis disparaissent. À partir des données de 5 000 clients, l’analyse cherche ce qui retient ou fait partir un client.",
      sections: [
        {
          titre: "Démarche",
          etapes: [
            "Nettoyage et exploration des données avec NumPy et Pandas.",
            "Visualisations avec Matplotlib et Seaborn.",
            "Modèle prédictif d’abandon (forêt aléatoire), évalué par une matrice de confusion.",
            "Classement des variables qui pèsent le plus sur l’abandon."
          ]
        },
        {
          titre: "Résultats",
          points: [
            "Le délai depuis la dernière commande est de loin le facteur le plus déterminant",
            "Le temps moyen de livraison arrive en deuxième position",
            "Les notes de l’application, les coupons ou la formule d’abonnement pèsent peu"
          ]
        },
        {
          titre: "Recommandation",
          points: [
            "Relancer automatiquement un client dès qu’il dépasse un seuil d’inactivité, avec une offre personnalisée",
            "Réduire les délais de livraison"
          ]
        }
      ]
    }
  },
  {
    titre: "Communication unifiée sous Asterisk",
    image: "assets/img/voip.jpg",
    technos: "Asterisk, SIP, XMPP, Postfix",
    icones: ["asterisk","sip","xmpp","postfix"],
    resume: "Téléphonie IP, messagerie vocale et instantanée, visioconférence et annuaire réunis sur un même serveur Ubuntu, avec Asterisk au centre.",
    fenetre: {type: "editeur", titre: "extensions.conf", position: "right: 4%; top: 8%"},
    code: [
      [["type","[interne]"]],
      [["com","; postes internes 1000 à 1099"]],
      [["mot","exten"],["txt"," => _10XX,"],["num","1"],["txt",","],["fn","NoOp"],["txt","(Appel vers "],["var","${EXTEN}"],["txt",")"]],
      [["txt"," "],["mot","same"],["txt"," => n,"],["fn","Dial"],["txt","(SIP/"],["var","${EXTEN}"],["txt",","],["num","20"],["txt",")"]],
      [["txt"," "],["mot","same"],["txt"," => n,"],["fn","VoiceMail"],["txt","("],["var","${EXTEN}"],["txt","@ucs,u)"]],
      [["txt"," "],["mot","same"],["txt"," => n,"],["fn","Hangup"],["txt","()"]],
      [["txt"," "]],
      [["com","; salle de visioconférence"]],
      [["mot","exten"],["txt"," => "],["num","8000"],["txt",","],["num","1"],["txt",","],["fn","Answer"],["txt","()"]]
    ],
    fiche: {
      technos: "Ubuntu Server, Asterisk, SIP, XMPP, Postfix",
      intro: "Quand appels, messages et réunions reposent sur des outils séparés, les utilisateurs jonglent entre plusieurs applications et l’administration se complique. Ce projet réunit les services de communication d’une organisation sur un seul serveur Ubuntu, avec Asterisk au centre.",
      sections: [
        {
          titre: "Services déployés",
          points: [
            "Téléphonie IP : Asterisk en IP-PBX, une extension par utilisateur",
            "Messagerie vocale quand l’appelé ne répond pas",
            "Messagerie instantanée entre collaborateurs",
            "Visioconférence audio et vidéo",
            "Annuaire centralisé des utilisateurs",
            "Mail, agenda et partage de fichiers"
          ]
        },
        {
          titre: "Administration",
          points: [
            "Installation et configuration des services sur Ubuntu Server",
            "Gestion des utilisateurs et de leurs accès",
            "Paramétrage réseau et vérification de la disponibilité de chaque composant",
            "Tests de communication entre les postes"
          ]
        }
      ]
    }
  }
];
