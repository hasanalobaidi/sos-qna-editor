function renderBuilderObjectChooserHeader(dialog, heading, close, filter, grid) {
  if(!dialog||!heading||!close||!filter||!grid){console.warn('[QNA] object chooser header elements missing');return;}
  const header=document.createElement('header');header.className='infographic-object-chooser__header';
  const toolbar=document.createElement('div');toolbar.className='infographic-object-chooser__toolbar';
  toolbar.append(filter,close);header.append(heading,toolbar);dialog.append(header,grid);
}
if(typeof window!=='undefined'){window.QNA ||= {};window.QNA.renderBuilderObjectChooserHeader=renderBuilderObjectChooserHeader;}
