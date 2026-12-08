#include <fstream>
#include <iostream>
using namespace std;

ifstream fin("graf.in");
int n, m, a[101][101], comp[101];

void dfs(int x, int k)
{
    comp[x] = k;                        // x apartine componentei k
    for (int y = 1; y <= n; y++)
    {
        if (a[x][y] == 1 && comp[y] == 0)
        {
            dfs(y, k);
        }
    }
}

int main()
{
    int x, y, nr = 0;
    fin >> n >> m;
    for (int i = 1; i <= m; i++)
    {
        fin >> x >> y;
        a[x][y] = a[y][x] = 1;
    }
    for (int i = 1; i <= n; i++)
    {
        if (comp[i] == 0)               // nod nevizitat: componenta noua
        {
            nr++;
            dfs(i, nr);
        }
    }
    cout << nr << "\n";
    for (int k = 1; k <= nr; k++)
    {
        for (int i = 1; i <= n; i++)
            if (comp[i] == k) cout << i << " ";
        cout << "\n";
    }
    return 0;
}
