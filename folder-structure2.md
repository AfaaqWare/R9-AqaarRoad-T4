# Folder Structure

```
R9-SurveyLand-T4/
├── .husky
│   ├── _
│   │   ├── .gitignore
│   │   ├── applypatch-msg
│   │   ├── commit-msg
│   │   ├── h
│   │   ├── husky.sh
│   │   ├── post-applypatch
│   │   ├── post-checkout
│   │   ├── post-commit
│   │   ├── post-merge
│   │   ├── post-rewrite
│   │   ├── pre-applypatch
│   │   ├── pre-auto-gc
│   │   ├── pre-commit
│   │   ├── pre-merge-commit
│   │   ├── pre-push
│   │   ├── pre-rebase
│   │   └── prepare-commit-msg
│   ├── commit-msg
│   ├── pre-commit
│   └── pre-push
├── .next
│   └── dev
│       ├── build
│       │   ├── chunks
│       │   │   ├── [root-of-the-server]__0dhog6e7wofbn._.js
│       │   │   ├── [root-of-the-server]__0dhog6e7wofbn._.js.map
│       │   │   ├── [root-of-the-server]__1nvwxt65m8t91._.js
│       │   │   ├── [root-of-the-server]__1nvwxt65m8t91._.js.map
│       │   │   ├── [turbopack-node]_transforms_webpack-loaders_ts_1nw9y6mi1x-xw._.js
│       │   │   ├── [turbopack-node]_transforms_webpack-loaders_ts_1nw9y6mi1x-xw._.js.map
│       │   │   ├── [turbopack]_runtime.js
│       │   │   ├── [turbopack]_runtime.js.map
│       │   │   ├── pool_entry-[turbopack-node]_transforms_webpack-loaders_ts_21971j8nic2qx._.js
│       │   │   └── pool_entry-[turbopack-node]_transforms_webpack-loaders_ts_21971j8nic2qx._.js.map
│       │   └── package.json
│       ├── cache
│       │   ├── images
│       │   │   ├── 8VwYCIgYMkCXfIeecNSBNc48Qct2hB_mZLRBwZwYN7w
│       │   │   │   └── 14400.1797283316286.TICUGFOKiMpqD7tYeuaarxst-6uE7GvFN0Qgc1_qFTY.Vy8iMzIwNC0xYTI3NThiYjQyZSI.webp
│       │   │   └── AO5Rxq15-qp6dfUzJQ8c-drXuSeLQ1WubJk3S8fvrwk
│       │   │       └── 14400.1797283316288.La4gz4t-xZgk5yvRUuEHdvp6-lMrmzxL_sTTSeXN2yE.Vy8iNDc4LTFhMjc1OGJiMzhkIg.webp
│       │   ├── turbopack
│       │   │   └── v16.4.6-54b876b6
│       │   │       ├── 00000005.sst
│       │   │       ├── 00000014.sst
│       │   │       ├── 00000018.meta
│       │   │       ├── 00000019.meta
│       │   │       ├── 00000024.del
│       │   │       ├── 00000027.sst
│       │   │       ├── 00000029.sst
│       │   │       ├── 00000030.meta
│       │   │       ├── 00000031.meta
│       │   │       ├── 00000034.sst
│       │   │       ├── 00000035.sst
│       │   │       ├── 00000036.sst
│       │   │       ├── 00000037.sst
│       │   │       ├── 00000038.meta
│       │   │       ├── 00000039.meta
│       │   │       ├── 00000040.del
│       │   │       ├── 00000041.sst
│       │   │       ├── 00000042.sst
│       │   │       ├── 00000043.sst
│       │   │       ├── 00000044.sst
│       │   │       ├── 00000045.meta
│       │   │       ├── 00000046.meta
│       │   │       ├── 00000047.meta
│       │   │       ├── 00000048.meta
│       │   │       ├── CURRENT
│       │   │       └── LOG
│       │   ├── .rscinfo
│       │   └── next-devtools-config.json
│       ├── logs
│       │   └── next-development.log
│       ├── server
│       │   ├── app
│       │   │   ├── (auth)
│       │   │   │   └── (entry)
│       │   │   │       └── verify
│       │   │   │           ├── page
│       │   │   │           │   ├── app-paths-manifest.json
│       │   │   │           │   ├── build-manifest.json
│       │   │   │           │   ├── client-components-ssr.js
│       │   │   │           │   ├── next-font-manifest.json
│       │   │   │           │   ├── react-loadable-manifest.json
│       │   │   │           │   └── server-reference-manifest.json
│       │   │   │           ├── page_client-reference-manifest.js
│       │   │   │           ├── page.js
│       │   │   │           └── page.js.map
│       │   │   └── (guest)
│       │   │       ├── page
│       │   │       │   ├── app-paths-manifest.json
│       │   │       │   ├── build-manifest.json
│       │   │       │   ├── client-components-ssr.js
│       │   │       │   ├── next-font-manifest.json
│       │   │       │   ├── react-loadable-manifest.json
│       │   │       │   └── server-reference-manifest.json
│       │   │       ├── page_client-reference-manifest.js
│       │   │       ├── page.js
│       │   │       └── page.js.map
│       │   ├── chunks
│       │   │   └── ssr
│       │   │       ├── _0c_d_e9yjcu7x._.js
│       │   │       ├── _0c_d_e9yjcu7x._.js.map
│       │   │       ├── _1-tp3o43wqlb6._.js
│       │   │       ├── _1-tp3o43wqlb6._.js.map
│       │   │       ├── _1776owkg1-hua._.js
│       │   │       ├── _1776owkg1-hua._.js.map
│       │   │       ├── [externals]__0cn_z4pzba_ao._.js
│       │   │       ├── [externals]__0cn_z4pzba_ao._.js.map
│       │   │       ├── [externals]__10y2j2aka8e1v._.js
│       │   │       ├── [externals]__10y2j2aka8e1v._.js.map
│       │   │       ├── [externals]__1vp7etusa_gny._.js
│       │   │       ├── [externals]__1vp7etusa_gny._.js.map
│       │   │       ├── [root-of-the-server]__0ixjokbw774_9._.js
│       │   │       ├── [root-of-the-server]__0ixjokbw774_9._.js.map
│       │   │       ├── [root-of-the-server]__0mbcv4b5qx88g._.js
│       │   │       ├── [root-of-the-server]__0mbcv4b5qx88g._.js.map
│       │   │       ├── [root-of-the-server]__0y0_snuizx-rh._.js
│       │   │       ├── [root-of-the-server]__0y0_snuizx-rh._.js.map
│       │   │       ├── [root-of-the-server]__120omrlkdta-f._.js
│       │   │       ├── [root-of-the-server]__120omrlkdta-f._.js.map
│       │   │       ├── [root-of-the-server]__1fb3_45rcp3e5._.js
│       │   │       ├── [root-of-the-server]__1fb3_45rcp3e5._.js.map
│       │   │       ├── [turbopack]_runtime.js
│       │   │       ├── [turbopack]_runtime.js.map
│       │   │       ├── node_modules_@tanstack_query-core_build_modern_0dc-ejh-eu__8._.js
│       │   │       ├── node_modules_@tanstack_query-core_build_modern_0dc-ejh-eu__8._.js.map
│       │   │       ├── node_modules_03zu_f8wi5brg._.js
│       │   │       ├── node_modules_03zu_f8wi5brg._.js.map
│       │   │       ├── node_modules_0e4cwstcw9fr5._.js
│       │   │       ├── node_modules_0e4cwstcw9fr5._.js.map
│       │   │       ├── node_modules_0luqm5e23zo2e._.js
│       │   │       ├── node_modules_0luqm5e23zo2e._.js.map
│       │   │       ├── node_modules_1_aarlguu9pcd._.js
│       │   │       ├── node_modules_1_aarlguu9pcd._.js.map
│       │   │       ├── node_modules_10cqyzym1goxr._.js
│       │   │       ├── node_modules_10cqyzym1goxr._.js.map
│       │   │       ├── node_modules_12y1ftuws-0cc._.js
│       │   │       ├── node_modules_12y1ftuws-0cc._.js.map
│       │   │       ├── node_modules_16d6gwn4ho_5w._.js
│       │   │       ├── node_modules_16d6gwn4ho_5w._.js.map
│       │   │       ├── node_modules_1724htaqeaaph._.js
│       │   │       ├── node_modules_1724htaqeaaph._.js.map
│       │   │       ├── node_modules_next_0ui_v-gf0o7cq._.js
│       │   │       ├── node_modules_next_0ui_v-gf0o7cq._.js.map
│       │   │       ├── node_modules_next_1_o5zxs01k1z6._.js
│       │   │       ├── node_modules_next_1_o5zxs01k1z6._.js.map
│       │   │       ├── node_modules_next_dist_07y16ndowljcf._.js
│       │   │       ├── node_modules_next_dist_07y16ndowljcf._.js.map
│       │   │       ├── node_modules_next_dist_0sf_tkqq9si2w._.js
│       │   │       ├── node_modules_next_dist_0sf_tkqq9si2w._.js.map
│       │   │       ├── node_modules_next_dist_client_components_0wpq8j32_ibz4._.js
│       │   │       ├── node_modules_next_dist_client_components_0wpq8j32_ibz4._.js.map
│       │   │       ├── node_modules_next_dist_client_components_1bi5-b2i59sgs._.js
│       │   │       ├── node_modules_next_dist_client_components_1bi5-b2i59sgs._.js.map
│       │   │       ├── node_modules_next_dist_client_components_builtin_forbidden_0symwr9mbf-fh.js
│       │   │       ├── node_modules_next_dist_client_components_builtin_forbidden_0symwr9mbf-fh.js.map
│       │   │       ├── node_modules_next_dist_client_components_builtin_global-error_0q-w892nagajq.js
│       │   │       ├── node_modules_next_dist_client_components_builtin_global-error_0q-w892nagajq.js.map
│       │   │       ├── node_modules_next_dist_client_components_builtin_unauthorized_0l_sp0xky89qu.js
│       │   │       ├── node_modules_next_dist_client_components_builtin_unauthorized_0l_sp0xky89qu.js.map
│       │   │       ├── node_modules_next_dist_compiled_00yj_1pr91zo-._.js
│       │   │       ├── node_modules_next_dist_compiled_00yj_1pr91zo-._.js.map
│       │   │       ├── node_modules_next_dist_esm_0_65u7e78e6h9._.js
│       │   │       ├── node_modules_next_dist_esm_0_65u7e78e6h9._.js.map
│       │   │       ├── node_modules_next_dist_esm_0q1fr0wk28vfu._.js
│       │   │       ├── node_modules_next_dist_esm_0q1fr0wk28vfu._.js.map
│       │   │       ├── node_modules_next_dist_esm_lib_0i7_y587f5_nr._.js
│       │   │       ├── node_modules_next_dist_esm_lib_0i7_y587f5_nr._.js.map
│       │   │       ├── node_modules_next_dist_esm_server_150uibu99jstt._.js
│       │   │       ├── node_modules_next_dist_esm_server_150uibu99jstt._.js.map
│       │   │       ├── node_modules_next_dist_esm_shared_lib_0rwgfgpa-cexu._.js
│       │   │       ├── node_modules_next_dist_esm_shared_lib_0rwgfgpa-cexu._.js.map
│       │   │       ├── node_modules_next_dist_server_route-modules_app-page_0qo_rmcihhsx5._.js
│       │   │       ├── node_modules_next_dist_server_route-modules_app-page_0qo_rmcihhsx5._.js.map
│       │   │       ├── src_02snef06_jo06._.js
│       │   │       ├── src_02snef06_jo06._.js.map
│       │   │       ├── src_05k2s230lcrv4._.js
│       │   │       ├── src_05k2s230lcrv4._.js.map
│       │   │       ├── src_1qrdtj7k7mccd._.js
│       │   │       ├── src_1qrdtj7k7mccd._.js.map
│       │   │       ├── src_1ttg7p_byqzyl._.js
│       │   │       ├── src_1ttg7p_byqzyl._.js.map
│       │   │       ├── src_messages_0s_njfy-ugd5o._.js
│       │   │       ├── src_messages_0s_njfy-ugd5o._.js.map
│       │   │       ├── src_messages_ar_json_[json]_cjs_0lz-68jxj2tno._.js
│       │   │       ├── src_messages_ar_json_[json]_cjs_0lz-68jxj2tno._.js.map
│       │   │       ├── src_messages_en_json_[json]_cjs_1qq3x3_xrkdea._.js
│       │   │       └── src_messages_en_json_[json]_cjs_1qq3x3_xrkdea._.js.map
│       │   ├── pages
│       │   │   ├── _app
│       │   │   │   ├── build-manifest.json
│       │   │   │   ├── client-build-manifest.json
│       │   │   │   ├── next-font-manifest.json
│       │   │   │   ├── pages-manifest.json
│       │   │   │   └── react-loadable-manifest.json
│       │   │   ├── _document
│       │   │   │   ├── next-font-manifest.json
│       │   │   │   ├── pages-manifest.json
│       │   │   │   └── react-loadable-manifest.json
│       │   │   ├── _error
│       │   │   │   ├── build-manifest.json
│       │   │   │   ├── client-build-manifest.json
│       │   │   │   ├── next-font-manifest.json
│       │   │   │   ├── pages-manifest.json
│       │   │   │   └── react-loadable-manifest.json
│       │   │   ├── _app.js
│       │   │   ├── _app.js.map
│       │   │   ├── _document.js
│       │   │   ├── _document.js.map
│       │   │   ├── _error.js
│       │   │   └── _error.js.map
│       │   ├── app-paths-manifest.json
│       │   ├── interception-route-rewrite-manifest.js
│       │   ├── middleware-build-manifest.js
│       │   ├── middleware-manifest.json
│       │   ├── next-font-manifest.js
│       │   ├── next-font-manifest.json
│       │   ├── pages-manifest.json
│       │   ├── preview-props.json
│       │   ├── server-reference-manifest.js
│       │   └── server-reference-manifest.json
│       ├── static
│       │   ├── chunks
│       │   │   ├── pages
│       │   │   │   ├── _app.js
│       │   │   │   └── _error.js
│       │   │   ├── _1-x8vs7cm149-._.js
│       │   │   ├── _1anvha4rlo79g._.js
│       │   │   ├── _1mwh97-rzes7g._.js
│       │   │   ├── _1nhx3glkvfrg4._.js.map
│       │   │   ├── _1qigxrbhs9_qq._.js
│       │   │   ├── _1qigxrbhs9_qq._.js.map
│       │   │   ├── [next]_entry_page-loader_ts_0z3haqkb6-d3h._.js
│       │   │   ├── [next]_entry_page-loader_ts_0z3haqkb6-d3h._.js.map
│       │   │   ├── [next]_entry_page-loader_ts_1aoli7mnyw1hs._.js
│       │   │   ├── [next]_entry_page-loader_ts_1aoli7mnyw1hs._.js.map
│       │   │   ├── [next]_internal_font_google_cairo_a481f4a1_module_css_1igg3k2-ikub5._.single.css
│       │   │   ├── [next]_internal_font_google_cairo_a481f4a1_module_css_1igg3k2-ikub5._.single.css.map
│       │   │   ├── [next]_internal_font_google_geist_mono_8d43a2aa_module_css_1igg3k2-ikub5._.single.css
│       │   │   ├── [next]_internal_font_google_geist_mono_8d43a2aa_module_css_1igg3k2-ikub5._.single.css.map
│       │   │   ├── [root-of-the-server]__02sxxpho_3e87._.js
│       │   │   ├── [root-of-the-server]__02sxxpho_3e87._.js.map
│       │   │   ├── [root-of-the-server]__0l4r13lr2xywy._.js
│       │   │   ├── [root-of-the-server]__0l4r13lr2xywy._.js.map
│       │   │   ├── [root-of-the-server]__1w-w6h_2_8rgn._.css
│       │   │   ├── [root-of-the-server]__1w-w6h_2_8rgn._.css.map
│       │   │   ├── [turbopack]_browser_dev_hmr-client_hmr-client_ts_0oc3hfxhoz2c3._.js
│       │   │   ├── [turbopack]_browser_dev_hmr-client_hmr-client_ts_1mojsayzyj2p6._.js
│       │   │   ├── [turbopack]_browser_dev_hmr-client_hmr-client_ts_1mojsayzyj2p6._.js.map
│       │   │   ├── 1daa_next_dist_compiled_react-dom_cjs_react-dom-client_development_0mp0cp_t-ezj9.js
│       │   │   ├── 1daa_next_dist_compiled_react-dom_cjs_react-dom-client_development_0mp0cp_t-ezj9.js.map
│       │   │   ├── 1q96_modules_next_dist_compiled_react-dom_cjs_react-dom_development_1sqry0_53krp4.js
│       │   │   ├── 1q96_modules_next_dist_compiled_react-dom_cjs_react-dom_development_1sqry0_53krp4.js.map
│       │   │   ├── node_modules_@swc_helpers_cjs_1r9vbqwj2323d._.js
│       │   │   ├── node_modules_@swc_helpers_cjs_1r9vbqwj2323d._.js.map
│       │   │   ├── node_modules_0bbiqpttu03mz._.js
│       │   │   ├── node_modules_0bbiqpttu03mz._.js.map
│       │   │   ├── node_modules_0n_1r24j3rzh_._.js
│       │   │   ├── node_modules_0n_1r24j3rzh_._.js.map
│       │   │   ├── node_modules_10e2-xouig913._.js
│       │   │   ├── node_modules_10e2-xouig913._.js.map
│       │   │   ├── node_modules_1h29batmldu9i._.js
│       │   │   ├── node_modules_1h29batmldu9i._.js.map
│       │   │   ├── node_modules_1u_-h1v56pkhg._.js
│       │   │   ├── node_modules_1u_-h1v56pkhg._.js.map
│       │   │   ├── node_modules_next_app_0yrdk3r5ni6li.js
│       │   │   ├── node_modules_next_app_0yrdk3r5ni6li.js.map
│       │   │   ├── node_modules_next_dist_1atto1n9flxez._.js
│       │   │   ├── node_modules_next_dist_1atto1n9flxez._.js.map
│       │   │   ├── node_modules_next_dist_1bjkg68unqmjx._.js
│       │   │   ├── node_modules_next_dist_1bjkg68unqmjx._.js.map
│       │   │   ├── node_modules_next_dist_1gdrd03q-xsfc._.js
│       │   │   ├── node_modules_next_dist_1gdrd03q-xsfc._.js.map
│       │   │   ├── node_modules_next_dist_build_polyfills_polyfill-nomodule.js
│       │   │   ├── node_modules_next_dist_build_polyfills_polyfill-nomodule.js.map
│       │   │   ├── node_modules_next_dist_client_0tk8-26rtzlym._.js
│       │   │   ├── node_modules_next_dist_client_0tk8-26rtzlym._.js.map
│       │   │   ├── node_modules_next_dist_client_16lnmlosr3ca7._.js
│       │   │   ├── node_modules_next_dist_client_16lnmlosr3ca7._.js.map
│       │   │   ├── node_modules_next_dist_client_1ohys4wzsw--s._.js
│       │   │   ├── node_modules_next_dist_client_1ohys4wzsw--s._.js.map
│       │   │   ├── node_modules_next_dist_compiled_14ibvnakj0v0q._.js
│       │   │   ├── node_modules_next_dist_compiled_14ibvnakj0v0q._.js.map
│       │   │   ├── node_modules_next_dist_compiled_1amofcmz--cdp._.js
│       │   │   ├── node_modules_next_dist_compiled_1amofcmz--cdp._.js.map
│       │   │   ├── node_modules_next_dist_compiled_1rva-8xykwpb-._.js
│       │   │   ├── node_modules_next_dist_compiled_1rva-8xykwpb-._.js.map
│       │   │   ├── node_modules_next_dist_compiled_next-devtools_index_090k2jmam7qwg.js
│       │   │   ├── node_modules_next_dist_compiled_next-devtools_index_090k2jmam7qwg.js.map
│       │   │   ├── node_modules_next_dist_compiled_react-dom_0grqycjrj6mju._.js
│       │   │   ├── node_modules_next_dist_compiled_react-dom_0grqycjrj6mju._.js.map
│       │   │   ├── node_modules_next_dist_compiled_react-server-dom-turbopack_164kp-67asdr9._.js
│       │   │   ├── node_modules_next_dist_compiled_react-server-dom-turbopack_164kp-67asdr9._.js.map
│       │   │   ├── node_modules_next_dist_shared_lib_196_nl_l493zz._.js
│       │   │   ├── node_modules_next_dist_shared_lib_196_nl_l493zz._.js.map
│       │   │   ├── node_modules_next_dist_shared_lib_1pjif-zr9-ese._.js
│       │   │   ├── node_modules_next_dist_shared_lib_1pjif-zr9-ese._.js.map
│       │   │   ├── node_modules_react-dom_13voigl36lis-._.js
│       │   │   ├── node_modules_react-dom_13voigl36lis-._.js.map
│       │   │   ├── node_modules_react-dom_cjs_react-dom_development_0d3scg3xnfy6h.js
│       │   │   ├── node_modules_react-dom_cjs_react-dom_development_0d3scg3xnfy6h.js.map
│       │   │   ├── node_modules_react-dom_cjs_react-dom-client_development_1nq9a-7w2rk6e.js
│       │   │   ├── node_modules_react-dom_cjs_react-dom-client_development_1nq9a-7w2rk6e.js.map
│       │   │   ├── pages__app_0du2_q-cjzmdk._.js
│       │   │   ├── pages__app_1vrma7lqc30ul._.js.map
│       │   │   ├── pages__error_1gb68scai-n28._.js
│       │   │   ├── pages__error_1pgzq42osfznh._.js.map
│       │   │   ├── src_0fs2502bzavf-._.js
│       │   │   ├── src_0fs2502bzavf-._.js.map
│       │   │   ├── src_1chn11t9x0lv1._.js
│       │   │   ├── src_1chn11t9x0lv1._.js.map
│       │   │   ├── src_1rnwx71a5si9e._.js
│       │   │   ├── src_1rnwx71a5si9e._.js.map
│       │   │   ├── src_app_globals_css_css_1igg3k2-ikub5._.single.css
│       │   │   ├── src_app_globals_css_css_1igg3k2-ikub5._.single.css.map
│       │   │   ├── turbopack-_1nhx3glkvfrg4._.js
│       │   │   ├── turbopack-pages__app_1vrma7lqc30ul._.js
│       │   │   └── turbopack-pages__error_1pgzq42osfznh._.js
│       │   ├── development
│       │   │   ├── _buildManifest.js
│       │   │   ├── _clientMiddlewareManifest.js
│       │   │   └── _ssgManifest.js
│       │   └── media
│       │       ├── 07a39a8a4660cc7c-s.p.0r6juujl39pe6.woff2
│       │       ├── 2a04751c893bf294-s.1rgnod-3esatf.woff2
│       │       ├── 2bb852295097cd96-s.2dbetqa9o8jxf.woff2
│       │       ├── 4fb4363ca5982ca4-s.p.40_3w74kn95bo.woff2
│       │       ├── 6e342921ee4dcd9d-s.2tuy5pz7dlieh.woff2
│       │       ├── 9eb5a876700c0028-s.1uyisp29ctx0d.woff2
│       │       ├── avatar1.png.103_lqnzn4fbj.jpg
│       │       ├── avatar2.png.1nx6hrpd_ze2m.jpg
│       │       ├── avatar3.png.1tyjnrd_1kmpn.jpg
│       │       ├── b0c6b664fd57c2c6-s.31988l_ccedte.woff2
│       │       ├── ba16e50e14e4f766-s.p.0nlsxckj73qpt.woff2
│       │       ├── f9a7f4f17784fbaa-s.p.08tn9snzkmifr.woff2
│       │       ├── favicon.392zpc5rij69g.ico
│       │       ├── Footer-Logo.0l4rlftwhmav5.png
│       │       ├── Frame 2147223660.2qx8rczc9ikfm.jpg
│       │       ├── hero-about.1r9khpwoz1gkc.jpg
│       │       ├── hero-image.30ugor5a76ro_.jpg
│       │       ├── image 10.2sl3af0sf6wne.png
│       │       ├── image 12.3fjddkg9nb475.png
│       │       ├── image 2.3mltye5i9eat3.png
│       │       ├── image 4.1worxy2dfkuai.png
│       │       ├── image 6.3xscxo5_g63e8.png
│       │       ├── image 8.09pvpj10kw7he.png
│       │       ├── image 9.0rj230y0bfqoz.png
│       │       ├── logo1.0cb6r573cyay8.png
│       │       ├── privacy-image.02h4q9umy2f0o.jpg
│       │       └── تفعيل الموقع.1p8fyjf0vgjck.jpg
│       ├── types
│       │   ├── cache-life.d.ts
│       │   ├── root-params.d.ts
│       │   ├── routes.d.ts
│       │   └── validator.ts
│       ├── build-manifest.json
│       ├── fallback-build-manifest.json
│       ├── package.json
│       ├── prerender-manifest.json
│       ├── routes-manifest.json
│       └── trace
├── .vscode
│   └── settings.json
├── public
│   ├── assets
│   │   └── lottie
│   │       ├── error.json
│   │       └── No-Data.json
│   └── images
│       └── mock
│           ├── property-1.jpg
│           ├── property-2.jpg
│           └── property-3.jpg
├── src
│   ├── app
│   │   ├── (auth)
│   │   │   ├── (entry)
│   │   │   │   ├── login
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── register
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── verify
│   │   │   │   │   └── page.tsx
│   │   │   │   └── layout.tsx
│   │   │   └── layout.tsx
│   │   ├── (guest)
│   │   │   ├── about
│   │   │   │   └── page.tsx
│   │   │   ├── privacy
│   │   │   │   └── page.tsx
│   │   │   ├── terms-and-conditions
│   │   │   │   └── page.tsx
│   │   │   ├── page.tsx
│   │   │   └── README.md
│   │   ├── (user)
│   │   │   ├── (profile)
│   │   │   │   ├── messages
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── notifications
│   │   │   │   │   └── page.tsx
│   │   │   │   └── layout.tsx
│   │   │   ├── favorites
│   │   │   │   └── page.tsx
│   │   │   └── layout.tsx
│   │   ├── privacy-page
│   │   │   └── page.tsx
│   │   ├── favicon.ico
│   │   ├── globals.css
│   │   └── layout.tsx
│   ├── assets
│   │   ├── icons
│   │   │   └── icons.tsx
│   │   └── images
│   │       ├── avatar1.png.jpg
│   │       ├── avatar2.png.jpg
│   │       ├── avatar3.png.jpg
│   │       ├── Footer-Logo.png
│   │       ├── Frame 2147223660.jpg
│   │       ├── hero-about.jpg
│   │       ├── hero-image.jpg
│   │       ├── image 10.png
│   │       ├── image 12.png
│   │       ├── image 2.png
│   │       ├── image 4.png
│   │       ├── image 6.png
│   │       ├── image 8.png
│   │       ├── image 9.png
│   │       ├── images.tsx
│   │       ├── logo1.png
│   │       ├── privacy-image.jpg
│   │       ├── Rectangle.png
│   │       └── تفعيل الموقع.jpg
│   ├── config
│   │   ├── env.ts
│   │   └── performance.ts
│   ├── core
│   │   ├── seo
│   │   │   ├── buildSeo.ts
│   │   │   ├── getPageSeo.ts
│   │   │   ├── seo.config.ts
│   │   │   └── seo.types.ts
│   │   └── ui-states
│   │       ├── EmptyState.tsx
│   │       ├── ErrorState.tsx
│   │       ├── index.ts
│   │       ├── LoadingState.tsx
│   │       └── NotFoundState.tsx
│   ├── design-system
│   │   └── variables.css
│   ├── i18n
│   │   ├── actions.ts
│   │   └── request.ts
│   ├── lib
│   │   └── utils.ts
│   ├── messages
│   │   ├── ar.json
│   │   └── en.json
│   ├── modules
│   │   ├── auth
│   │   │   ├── api
│   │   │   │   └── otp.ts
│   │   │   ├── components
│   │   │   │   ├── atoms
│   │   │   │   │   ├── AuthLoadingScreen.tsx
│   │   │   │   │   ├── otp-field.tsx
│   │   │   │   │   ├── otp-icon.tsx
│   │   │   │   │   └── README.md
│   │   │   │   ├── molecules
│   │   │   │   │   ├── AuthHeader.tsx
│   │   │   │   │   ├── otp-header.tsx
│   │   │   │   │   ├── README.md
│   │   │   │   │   ├── resend-code.tsx
│   │   │   │   │   └── stepper.tsx
│   │   │   │   ├── organisms
│   │   │   │   │   ├── AuthLayout.tsx
│   │   │   │   │   ├── README.md
│   │   │   │   │   └── verify-otp-form.tsx
│   │   │   │   └── README.md
│   │   │   ├── hooks
│   │   │   │   ├── README.md
│   │   │   │   └── use-countdown.ts
│   │   │   ├── otp
│   │   │   │   └── components
│   │   │   │       ├── OtpInput.tsx
│   │   │   │       └── ResendCode.tsx
│   │   │   ├── types
│   │   │   │   ├── otp.types.ts
│   │   │   │   ├── README.md
│   │   │   │   └── types.ts
│   │   │   ├── utils
│   │   │   │   └── README.md
│   │   │   └── README.md
│   │   ├── guest
│   │   │   ├── about
│   │   │   │   ├── components
│   │   │   │   │   ├── atoms
│   │   │   │   │   │   └── README.md
│   │   │   │   │   ├── molecules
│   │   │   │   │   │   ├── AboutStatCard.tsx
│   │   │   │   │   │   └── README.md
│   │   │   │   │   ├── organisms
│   │   │   │   │   │   ├── AboutHeroSection.tsx
│   │   │   │   │   │   └── README.md
│   │   │   │   │   └── README.md
│   │   │   │   └── utils
│   │   │   │       └── data.tsx
│   │   │   ├── components
│   │   │   │   ├── atoms
│   │   │   │   │   ├── Avatar.tsx
│   │   │   │   │   ├── Btn.tsx
│   │   │   │   │   ├── Heading.tsx
│   │   │   │   │   ├── Login.tsx
│   │   │   │   │   ├── NavContent.tsx
│   │   │   │   │   ├── NavLogo.tsx
│   │   │   │   │   ├── Paragraph.tsx
│   │   │   │   │   ├── Rating.tsx
│   │   │   │   │   └── SelectDroplist.tsx
│   │   │   │   ├── molecules
│   │   │   │   │   ├── Footer.tsx
│   │   │   │   │   ├── Navbar.tsx
│   │   │   │   │   ├── sectionHeading.tsx
│   │   │   │   │   ├── TermCard.tsx
│   │   │   │   │   ├── TermsIntroNotice.tsx
│   │   │   │   │   └── TermsLegalCta.tsx
│   │   │   │   └── organisms
│   │   │   │       ├── AboutContactSection.tsx
│   │   │   │       ├── ReviewSection.tsx
│   │   │   │       ├── SpecialDevelopersSec.tsx
│   │   │   │       ├── TermsContentSection.tsx
│   │   │   │       └── TestimonialCard.tsx
│   │   │   ├── home
│   │   │   │   ├── components
│   │   │   │   │   ├── atoms
│   │   │   │   │   │   └── README.md
│   │   │   │   │   ├── molecules
│   │   │   │   │   │   ├── MapFeatureItem.tsx
│   │   │   │   │   │   ├── MapPreviewDialog.tsx
│   │   │   │   │   │   ├── SearchComponent.tsx
│   │   │   │   │   │   └── userjourneycard.tsx
│   │   │   │   │   ├── organisms
│   │   │   │   │   │   ├── HeroSection.tsx
│   │   │   │   │   │   ├── MapSearchSection.tsx
│   │   │   │   │   │   └── userjourney.tsx
│   │   │   │   │   └── README.md
│   │   │   │   └── utils
│   │   │   │       └── data.tsx
│   │   │   ├── hooks
│   │   │   │   └── README.md
│   │   │   ├── privacy
│   │   │   │   ├── components
│   │   │   │   │   ├── atoms
│   │   │   │   │   │   └── privacy-top-section.tsx
│   │   │   │   │   ├── molecules
│   │   │   │   │   │   └── privacy-top-section.tsx
│   │   │   │   │   └── organisms
│   │   │   │   │       ├── privacy-top-section.tsx
│   │   │   │   │       └── PrivacyBottomSection.tsx
│   │   │   │   └── utils
│   │   │   │       └── data.ts
│   │   │   ├── types
│   │   │   │   ├── about.types.ts
│   │   │   │   ├── privacy.types.ts
│   │   │   │   └── types.ts
│   │   │   ├── utils
│   │   │   │   ├── data.tsx
│   │   │   │   ├── NavData.tsx
│   │   │   │   ├── privacy-page.utils.ts
│   │   │   │   └── testimonial-cards-data.ts
│   │   │   └── README.md
│   │   ├── messages
│   │   │   ├── components
│   │   │   │   └── organisms
│   │   │   │       └── MessagesView.tsx
│   │   │   ├── types
│   │   │   │   └── types.tsx
│   │   │   └── utils
│   │   │       └── data.ts
│   │   ├── notifications
│   │   │   ├── components
│   │   │   │   └── organisms
│   │   │   │       └── NotificationsView.tsx
│   │   │   ├── types
│   │   │   │   └── types.ts
│   │   │   └── utils
│   │   │       └── data.ts
│   │   └── user
│   │       ├── favorites
│   │       │   ├── components
│   │       │   │   ├── molecules
│   │       │   │   │   ├── FavoritesToolbar.tsx
│   │       │   │   │   └── FilterChips.tsx
│   │       │   │   └── organisms
│   │       │   │       ├── FavoritesGrid.tsx
│   │       │   │       └── FavoritesView.tsx
│   │       │   ├── hooks
│   │       │   │   └── useFavorites.ts
│   │       │   └── utils
│   │       │       └── data.ts
│   │       └── types
│   │           └── types.ts
│   ├── providers
│   │   ├── ReactQueryProvider.tsx
│   │   └── README.md
│   ├── services
│   │   ├── ApiClient.ts
│   │   ├── AxiosConfig.ts
│   │   ├── localeService.ts
│   │   └── tokenService.ts
│   ├── shared
│   │   ├── components
│   │   │   ├── atoms
│   │   │   │   ├── Icon.tsx
│   │   │   │   ├── ProfileAvatar.tsx
│   │   │   │   ├── README.md
│   │   │   │   ├── Text.tsx
│   │   │   │   └── Title.tsx
│   │   │   ├── molecules
│   │   │   │   ├── LocaleSwitcher.tsx
│   │   │   │   ├── ProfileHeader.tsx
│   │   │   │   ├── ProfileNavTabs.tsx
│   │   │   │   ├── PropertyCard.tsx
│   │   │   │   ├── PropertySpec.tsx
│   │   │   │   └── SectionHeader.tsx
│   │   │   ├── organisms
│   │   │   │   └── README.md
│   │   │   └── ui
│   │   │       ├── badge.tsx
│   │   │       ├── button.tsx
│   │   │       ├── card.tsx
│   │   │       ├── dialog.tsx
│   │   │       ├── direction.tsx
│   │   │       └── input-otp.tsx
│   │   ├── guards
│   │   │   ├── AuthGaurd.tsx
│   │   │   └── README.md
│   │   ├── hooks
│   │   │   ├── README.md
│   │   │   ├── useApiMutation.ts
│   │   │   └── useApiQuery.ts
│   │   ├── types
│   │   │   ├── api-error-response.ts
│   │   │   ├── README.md
│   │   │   └── types.ts
│   │   └── utils
│   │       ├── data.tsx
│   │       ├── format.ts
│   │       ├── getApiErrorMessage.ts
│   │       └── README.md
│   └── styles
│       └── variables.css
├── .env
├── .gitignore
├── .prettierrc
├── AGENTS.md
├── commitlint.config.js
├── components.json
├── eslint.config.mjs
├── folder-structure.md
├── next.config.ts
├── package-lock.json
├── package.json
├── README.md
└── tsconfig.json
```
